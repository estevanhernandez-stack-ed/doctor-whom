import os
import glob
import re
import time
import requests
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

ELEVENLABS_API_KEY = os.getenv("ELEVENLABS_API_KEY")

# Mapping of your script tags to actual ElevenLabs Voice IDs
# Replace 'your_voice_id_here' with the actual IDs from your ElevenLabs account.
# You can find the Voice ID in the VoiceLab page by clicking the ID icon next to a voice.
VOICES = {
    # Default narrator voice
    'NARRATOR': '8gpP3pZU3NERlkDEdxub',
    
    # Character voices
    'DOCTOR': 'Z1XANW2S7adUEcqKCBlA',
    'ROSE': 'gyeuMTz1KvJp8hqXmFe9',
    'JOHN': 'P3dT1htOrqCS5wjR5vny',
    'PAUL': 'Sun6GPdivU7N4kTmYtDw',
    'GEORGE': 'kmSVBPu7loj4ayNinwWM',
    'RICHIE': 'E95NigJoVU5BI8HjQeN3',
    'PETE': '8gpP3pZU3NERlkDEdxub', # Falling back to narrator
    'BRUNO': 'uWjgUwvlRVb9s2zMRz8v',
    'DALEK_MAESTRO': 'ZEcx3Wdpj4EvM8PltzHY',
}

# The default voice to use if we encounter a tag not in VOICES
DEFAULT_VOICE = VOICES['NARRATOR']

def generate_tts(text, voice_id, output_path):
    """Call the ElevenLabs API to generate TTS audio and save it."""
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"
    
    headers = {
        "xi-api-key": ELEVENLABS_API_KEY,
        "Content-Type": "application/json"
    }
    
    data = {
        "text": text,
        # Adjust stability and similarity based on your preference
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75,
            "use_speaker_boost": True
        }
    }
    
    print(f"    -> Requesting audio for Voice ID: {voice_id} ...")
    response = requests.post(url, json=data, headers=headers)
    
    if response.status_code == 200:
        with open(output_path, 'wb') as f:
            f.write(response.content)
        print(f"    -> Saved {output_path}")
        return True
    else:
        print(f"    -> Error {response.status_code}: {response.text}")
        return False

def stitch_audio(chapter_out_dir, chapter_name):
    """Combines all generated clips in a folder into one complete chapter MP3."""
    print(f"\n  Stitching audio files for {chapter_name}...")
    files = sorted(glob.glob(os.path.join(chapter_out_dir, "*.mp3")))
    
    # Ignore any already-stitched files if running again
    stitched_path = os.path.join(chapter_out_dir, f"{chapter_name}_Complete.mp3")
    if stitched_path in files:
        files.remove(stitched_path)
        
    if not files:
        return
        
    try:
        from pydub import AudioSegment
        combined = AudioSegment.empty()
        for f in files:
            combined += AudioSegment.from_mp3(f)
        combined.export(stitched_path, format="mp3")
        print(f"  -> Successfully stitched {len(files)} clips into {stitched_path} (via pydub)")
    except Exception as e:
        print(f"  -> Note: pydub/ffmpeg failed ({e}). Falling back to simple binary concatenation...")
        # Binary append works surprisingly well for identical format ElevenLabs mp3s
        with open(stitched_path, 'wb') as outfile:
            for f in files:
                with open(f, 'rb') as infile:
                    outfile.write(infile.read())
        print(f"  -> Successfully stitched {len(files)} clips into {stitched_path} (via binary concatenation)")


def process_file(filepath, out_dir):
    """Reads a chunked txt file, strips the speaker brackets, and generates audio."""
    filename = os.path.basename(filepath)
    chapter_name = os.path.splitext(filename)[0]
    
    # Create a subfolder for this chapter to keep the clips organized
    chapter_out_dir = os.path.join(out_dir, chapter_name)
    os.makedirs(chapter_out_dir, exist_ok=True)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()
    
    # The file has blocks separated by blank lines, 
    # where the first line of some blocks is [SPEAKER_NAME]
    blocks = text.split('\n\n')
    
    current_speaker = 'NARRATOR'
    
    for idx, block in enumerate(blocks):
        block = block.strip()
        if not block:
            continue
            
        # Optional: Skip directions matching exact strings. But we don't need this often,
        # because your issue was ElevenLabs reading the [DOCTOR] tag aloud, which we fix below.
        if block in ['* * *'] or block.startswith('CHAPTER'):
            print(f"  Skipping block: {block[:20]}...")
            continue
            
        lines = block.split('\n')
        
        # Check if the block starts with a speaker tag like [DOCTOR]
        match = re.search(r'^\[([A-Z_]+)\]', lines[0])
        
        if match:
            speaker_tag = match.group(1)
            # Remove the tag from the text entirely! So ElevenLabs won't read it out loud.
            text_to_read = '\n'.join(lines[1:]).strip()
        else:
            # If no new speaker tag, assume it's a continuation of the previous speaker
            speaker_tag = current_speaker
            text_to_read = '\n'.join(lines).strip()
            
        # Update our running speaker history
        if _is_known_speaker(speaker_tag):
            current_speaker = speaker_tag

        if not text_to_read:
            # Empty after removing tag
            continue

        # Map to an ElevenLabs voice ID
        voice_id = VOICES.get(speaker_tag, DEFAULT_VOICE)
        
        # Audio filename format: Ch01-001_DOCTOR.mp3
        clip_name = f"{chapter_name}_part{idx:03d}_{speaker_tag}.mp3"
        out_path = os.path.join(chapter_out_dir, clip_name)
        
        print(f"  [{idx:03d}] {speaker_tag} says: '{text_to_read[:40]}...'")
        
        # If the file already exists, skip generating to save API quota!
        if os.path.exists(out_path):
            print(f"    -> {clip_name} already exists. Skipping.")
        else:
            success = generate_tts(text_to_read, voice_id, out_path)
            # Add a small delay to avoid hitting rate limits on the API
            time.sleep(0.5)

    # Finally, stitch them together
    # User requested skipping stitch step to use ClipChamp
    # stitch_audio(chapter_out_dir, chapter_name)

def _is_known_speaker(tag):
    return tag in VOICES

if __name__ == "__main__":
    if not ELEVENLABS_API_KEY or ELEVENLABS_API_KEY == "your_elevenlabs_api_key_here":
        print("ERROR: Please set your ELEVENLABS_API_KEY in the .env file!")
        exit(1)
        
    input_dir = 'chapters-elevenlabs'
    output_dir = 'audio-elevenlabs'
    
    os.makedirs(output_dir, exist_ok=True)
    
    files_to_process = sorted(glob.glob(os.path.join(input_dir, 'Ch*.txt')))
    
    print(f"Found {len(files_to_process)} chapter files. Starting processing...")
    
    # Process all chapter files
    for filepath in files_to_process:
        print(f"\nProcessing {filepath}...")
        process_file(filepath, output_dir)
        
    print("\nGeneration fully complete!")

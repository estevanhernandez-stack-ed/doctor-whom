import os
import glob
import re
import requests
from dotenv import load_dotenv

load_dotenv()
ELEVENLABS_API_KEY = os.getenv('ELEVENLABS_API_KEY')

VOICES = {
    'NARRATOR': '8gpP3pZU3NERlkDEdxub'
}

def generate_tts(text, output_path):
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICES['NARRATOR']}"
    headers = {
        "xi-api-key": ELEVENLABS_API_KEY,
        "Content-Type": "application/json"
    }
    data = {
        "text": text,
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75,
            "use_speaker_boost": True
        }
    }
    response = requests.post(url, json=data, headers=headers)
    if response.status_code == 200:
        with open(output_path, 'wb') as f:
            f.write(response.content)
        print(f"Saved correctly: {output_path}")
    else:
        print(f"Error: {response.text}")

def fix_stutters():
    files = sorted(glob.glob('chapters-elevenlabs/*.txt'))
    for filepath in files:
        chapter_name = os.path.basename(filepath).replace('_elevenlabs.txt', '').replace('.txt', '')
        out_dir = os.path.join('audio-elevenlabs', chapter_name)
        os.makedirs(out_dir, exist_ok=True)

        with open(filepath, 'r', encoding='utf-8') as f:
            text = f.read()

        blocks = text.split('\n\n')
        current_speaker = 'NARRATOR'
        
        valid_idx = 0
        for block in blocks:
            block = block.strip()
            if not block:
                continue
                
            if block in ['* * *'] or block.startswith('CHAPTER '):
                # The generate_audio.py ignores these lines but still increments the valid_idx!
                valid_idx += 1
                continue
                
            lines = block.split('\n')
            match = re.search(r'^\[([A-Z_]+)\]', lines[0])
            
            if match:
                speaker_tag = match.group(1)
                text_to_read = '\n'.join(lines[1:]).strip()
            else:
                speaker_tag = current_speaker
                text_to_read = '\n'.join(lines).strip()
                
            if speaker_tag != current_speaker:
                current_speaker = speaker_tag

            # Clean hyphens in known stutter words so it reads correctly!
            cleaned_text = text_to_read.replace('J-A-G-G-ED G-L-I-TCH', 'JAGGED GLITCH').replace('F-A-I-N-T, G-L-I-T-C-H-I-N-G', 'FAINT, GLITCHING')
            
            # If we successfully cleaned it, generate it with an EDIT suffix
            if cleaned_text != text_to_read:
                print(f"Found stutter in {chapter_name} block {valid_idx}!")
                clip_name = f"{chapter_name}_part{valid_idx:03d}_{current_speaker}_EDIT.mp3"
                out_path = os.path.join(out_dir, clip_name)
                generate_tts(cleaned_text, out_path)
            
            valid_idx += 1

if __name__ == '__main__':
    fix_stutters()

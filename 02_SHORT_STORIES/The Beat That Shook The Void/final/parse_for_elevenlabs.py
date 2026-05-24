import re
import os
import glob

# Speaker names mapping to ensure we check them all equally
SPEAKER_NAMES = {
    r'\b(?:the\s+)?Doctor\b': 'DOCTOR',
    r'\bRose\b': 'ROSE',
    r'\bJohn\b': 'JOHN',
    r'\bPaul\b': 'PAUL',
    r'\bGeorge\b': 'GEORGE',
    r'\b(?:Richie|Ringo)\b': 'RICHIE',
    r'\bPete\b': 'PETE',
    r'\bBruno\b': 'BRUNO'
}

# Dalek speech is all caps in quotes or with DALEK prefix
DALEK_PATTERNS = [
    r'"[A-Z\s!?—.]+?"',  # All-caps dialogue
    r'DALEK|MAESTRO',
]

def detect_speaker(paragraph, prev_speaker=None):
    """Detect who is speaking in a paragraph with robust noun-verb matching."""
    has_dialogue = '"' in paragraph

    if not has_dialogue:
        return 'NARRATOR', False

    # Check for Dalek speech (all caps in quotes)
    quotes = re.findall(r'"([^"]*)"', paragraph)
    for quote in quotes:
        if quote == quote.upper() and len(quote) > 5 and any(w in quote for w in ['EXTERMINATE', 'IDENTIFY', 'ORDER', 'HARMONY', 'SIPHON', 'DEVIATION', 'STATIC', 'SYMPHONY', 'RHYTHM', 'INTRUDERS', 'ACCELERATE', 'DEVIANT', 'CHRONO']):
            return 'DALEK_MAESTRO', True

    # Find all text outside of quotes (i.e. the narrator's attributions)
    narration_text = re.sub(r'"([^"]*)"', '', paragraph)
    
    # 1. First priority: look for NAME + SPEECH VERB or SPEECH VERB + NAME
    speech_verbs = r'(?:said|says|asked|shouted|whispered|muttered|grumbled|cried|replied|added|yelled)'
    for pattern, tag in SPEAKER_NAMES.items():
        # E.g. "Paul said" or "said Paul"
        if re.search(rf'{pattern}\s+{speech_verbs}', narration_text, re.IGNORECASE) or \
           re.search(rf'{speech_verbs}\s+{pattern}', narration_text, re.IGNORECASE):
            return tag, True

    # 2. Second priority: If no direct speech verb is used, find the FIRST name mentioned in the narration text
    # This prevents priority overlaps (e.g. seeing "Rose" first in the list when "Paul" is 1st in the text)
    first_match_tag = None
    first_match_index = 999999
    
    for pattern, tag in SPEAKER_NAMES.items():
        match = re.search(pattern, narration_text, re.IGNORECASE)
        if match and match.start() < first_match_index:
            first_match_index = match.start()
            first_match_tag = tag
            
    if first_match_tag:
        return first_match_tag, True

    # 3. Third priority: Check for continuation dialogue (paragraph starts with quote, no attribution)
    if paragraph.strip().startswith('"'):
        if prev_speaker and prev_speaker != 'NARRATOR':
            return prev_speaker, True

    # Default: narration with embedded dialogue
    return 'NARRATOR', False


def split_mixed_paragraph(paragraph, speaker):
    """Split a paragraph that has both narration and dialogue into separate blocks."""
    blocks = []

    # If it's pure narration, return as-is
    if '"' not in paragraph:
        return [('NARRATOR', paragraph)]

    # If the speaker is identified and the paragraph is short/mostly dialogue
    stripped = paragraph.strip()
    if speaker != 'NARRATOR':
        # Extract the dialogue part
        dialogue_match = re.findall(r'"([^"]*)"', paragraph)
        if dialogue_match:
            # Get narration parts
            parts = re.split(r'"[^"]*"', paragraph)

            result = []
            dialogue_idx = 0
            for i, part in enumerate(parts):
                part = part.strip()
                if part:
                    result.append(('NARRATOR', part))
                if dialogue_idx < len(dialogue_match):
                    result.append((speaker, f'"{dialogue_match[dialogue_idx]}"'))
                    dialogue_idx += 1
            return result if result else [('NARRATOR', paragraph)]

    return [(speaker if speaker != 'NARRATOR' else 'NARRATOR', paragraph)]


def process_chapter(text):
    """Process a chapter into tagged blocks."""
    # Split into paragraphs
    paragraphs = text.split('\n\n')

    blocks = []
    prev_speaker = 'NARRATOR'

    for para in paragraphs:
        para = para.strip()
        if not para:
            continue

        # Skip scene breaks
        if para == '* * *':
            blocks.append(('NARRATOR', '---'))
            continue

        # Skip chapter headers
        if para.startswith('CHAPTER'):
            blocks.append(('NARRATOR', para))
            continue

        speaker, has_dialogue = detect_speaker(para, prev_speaker)

        if has_dialogue and speaker != 'NARRATOR':
            # Try to split mixed narration/dialogue
            sub_blocks = split_mixed_paragraph(para, speaker)
            blocks.extend(sub_blocks)
        else:
            blocks.append((speaker, para))

        if has_dialogue:
            prev_speaker = speaker

    return blocks


def format_for_elevenlabs(blocks):
    """Format blocks with speaker tags for ElevenLabs."""
    output = []
    current_speaker = None

    for speaker, text in blocks:
        if speaker != current_speaker:
            output.append(f'\n[{speaker}]')
            current_speaker = speaker
        output.append(text)

    return '\n'.join(output).strip()


# Process all chapter files
chapter_dir = 'chapters'
output_dir = 'chapters-elevenlabs'

for filepath in sorted(glob.glob(os.path.join(chapter_dir, 'Ch*.txt'))):
    filename = os.path.basename(filepath)
    print(f'Processing {filename}...')

    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()

    blocks = process_chapter(text)
    formatted = format_for_elevenlabs(blocks)

    output_path = os.path.join(output_dir, filename)
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(formatted)

    # Count speakers
    speakers = set(s for s, _ in blocks)
    print(f'  Speakers found: {", ".join(sorted(speakers))}')

print('\nDone! Files in chapters-elevenlabs/')

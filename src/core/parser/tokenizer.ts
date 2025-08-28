import { Token } from '../../types';

export function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  
  // Split input into sentences
  const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  let position = 0;
  
  sentences.forEach(sentence => {
    const trimmedSentence = sentence.trim();
    
    // Extract key phrases
    const phrases = extractPhrases(trimmedSentence);
    
    phrases.forEach(phrase => {
      // Identify the type of phrase
      const type = identifyPhraseType(phrase);
      
      tokens.push({
        type,
        value: phrase,
        position: position++
      });
    });
  });
  
  return tokens;
}

function extractPhrases(sentence: string): string[] {
  // Split by common conjunctions and prepositions
  return sentence
    .split(/\s+(and|with|containing|that has|including)\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

function identifyPhraseType(phrase: string): string {
  // Check for common UI component keywords
  if (/\b(page|screen|view)\b/i.test(phrase)) return 'container';
  if (/\b(header|heading|title)\b/i.test(phrase)) return 'header';
  if (/\b(footer)\b/i.test(phrase)) return 'footer';
  if (/\b(button|submit|cancel)\b/i.test(phrase)) return 'button';
  if (/\b(form|input|field|text box|checkbox|radio|dropdown|select)\b/i.test(phrase)) return 'form';
  if (/\b(image|picture|photo|icon)\b/i.test(phrase)) return 'image';
  if (/\b(navigation|menu|navbar|nav|sidebar)\b/i.test(phrase)) return 'navigation';
  if (/\b(card|panel|box|container)\b/i.test(phrase)) return 'card';
  if (/\b(list|items)\b/i.test(phrase)) return 'list';
  if (/\b(table|grid|data)\b/i.test(phrase)) return 'table';
  
  // Default to text if no specific type is identified
  return 'text';
}

// Made with Bob

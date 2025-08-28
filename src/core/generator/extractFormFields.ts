/**
 * Helper function to extract form fields from a form description
 */
export function extractFormFields(formDescription: string): { id: string; label: string; type: string }[] {
  const fields: { id: string; label: string; type: string }[] = [];
  
  // Match patterns like "form with text field labeled Name and email field labeled Email"
  const fieldMatches = formDescription.match(/(\w+) field labeled (\w+)/g);
  
  if (fieldMatches) {
    fieldMatches.forEach(match => {
      const matchResult = match.match(/(\w+) field labeled (\w+)/);
      if (matchResult) {
        const fieldType = matchResult[1];
        const fieldLabel = matchResult[2];
        
        if (fieldType && fieldLabel) {
          const id = fieldLabel.toLowerCase().replace(/\s+/g, '-');
          let type = 'text';
          
          // Map field types to HTML input types
          switch (fieldType.toLowerCase()) {
            case 'email':
              type = 'email';
              break;
            case 'password':
              type = 'password';
              break;
            case 'number':
              type = 'number';
              break;
            case 'date':
              type = 'date';
              break;
            case 'textarea':
              type = 'textarea';
              break;
            case 'checkbox':
              type = 'checkbox';
              break;
            case 'radio':
              type = 'radio';
              break;
            default:
              type = 'text';
          }
          
          fields.push({ id, label: fieldLabel, type });
        }
      }
    });
  }
  
  // If no fields were extracted, add default fields
  if (fields.length === 0) {
    fields.push(
      { id: 'name', label: 'Name', type: 'text' },
      { id: 'email', label: 'Email', type: 'email' },
      { id: 'message', label: 'Message', type: 'textarea' }
    );
  }
  
  return fields;
}

// Made with Bob

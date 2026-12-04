export const company = 'Paataal Disposables Private Limited';
export const email = 'paataaldisposable@gmail.com';
const emailSubject = 'Enquiry for Paataal Disposables';
const emailBody = [
  'Hello Paataal team,',
  '',
  'I’m writing to learn more about Paataal Disposables and your products.',
  '',
  'My question is:',
  '',
  '',
  'Thank you,',
  '',
].join('\r\n');
export const contactEmailLink = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
export const contactGmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
export const address = 'Kasipur, Uttarakhand 244712, India';
export const established = '2005';

export const products = [
  {
    id: 'paper-disposables',
    title: 'Paper disposables',
    image: 'tableware',
    alt: 'Kraft paper cups, bowls and plates',
    description: 'The range pictured includes kraft paper cups for drinks, bowls for individual portions, and plates for serving snacks and meals.',
  },
  {
    id: 'paper-rolls',
    title: 'Paper rolls',
    image: 'rolls',
    alt: 'Upright brown and blue paper rolls',
    description: 'Paper wound around a core feeds as one continuous sheet. This format suits printing and converting processes that cut or shape the paper further down the line.',
  },
  {
    id: 'printed-paper',
    title: 'Printed paper',
    image: 'print',
    alt: 'Stacks of printed sheets on a conveyor',
    description: 'Printing puts text, colour and imagery onto the sheet. The photo shows printed sheets stacked on a conveyor, with the artwork visible on the top of each stack.',
  },
];

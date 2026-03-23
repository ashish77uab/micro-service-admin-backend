import fs from 'fs'
import path from 'path'

const pages = [{
  slug: 'faq',
  title: JSON.stringify({ EN: 'FAQ' }),
  content: JSON.stringify({ EN: fs.readFileSync(path.join(__dirname, './faq.html')).toString() })
}, {
  slug: 'privacy-policy',
  title: JSON.stringify({ EN: 'Privacy Policy' }),
  content: JSON.stringify({ EN: fs.readFileSync(path.join(__dirname, './privacyPolicy.html')).toString() })
}, {
  slug: 'bonus-terms',
  title: JSON.stringify({ EN: 'Bonus Terms' }),
  content: JSON.stringify({ EN: fs.readFileSync(path.join(__dirname, './bonusTerms.html')).toString() })
}, {
  slug: 'general-terms',
  title: JSON.stringify({ EN: 'General Terms & Conditions' }),
  content: JSON.stringify({ EN: fs.readFileSync(path.join(__dirname, './generalTerms.html')).toString() })
}, {
  slug: 'responsible-gambling',
  title: JSON.stringify({ EN: 'Responsible Gambling' }),
  content: JSON.stringify({ EN: fs.readFileSync(path.join(__dirname, './responsibleGambling.html')).toString() })
}]

export { pages }

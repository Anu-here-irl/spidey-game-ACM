// ============================================================================
// SPIDEY QUIZ SWINGER — Pure Phaser 3 (Arcade Physics) build
// Translated from the Astrocade platform version.
// Drop this file into a vanilla Vite + Phaser project as src/main.js
// (npm i phaser, then `import './main.js'` from your index / or make this
// the Vite entry point directly).
// ============================================================================

import Phaser from 'phaser';

// ----------------------------------------------------------------------------
// SETTINGS  (mirrors the Astrocade gameConfig.settings block 1:1)
// ----------------------------------------------------------------------------
const SETTINGS = {
  wrongDistanceChange: 150,
  crateSpeed: 150,
  scrollSpeed: 30,
  boostDuration: 1,
  laneSwitchSpeed: 0.25,
  boostMultiplier: 2,
  correctDistanceChange: 100,
  lossThreshold: 1000,
  spawnX: 1400,
  minQuestionsInRound: 6,
  startingDistance: 500,
  maxQuestionsInRound: 100,
  winThreshold: 200,
  masterVolume: 0.5,
  zipIntensity: 200,
};

const WIN_STREAK = 5;
const MAX_LIVES = 2;

// ----------------------------------------------------------------------------
// TRIVIA DATABASE (answer[0] is always the correct one, shuffled at spawn time)
// ----------------------------------------------------------------------------
const TRIVIA_DB = [
  { q: 'What does HTML stand for?', a: ['HyperText Markup Language', 'Hyperlink Text language', 'Home Tool Markup Language'] },
  { q: 'Which tag is used for a large heading?', a: ['<h1>', '<h6>', '<head>'] },
  { q: 'Which tag creates a line break?', a: ['<br>', '<hr>', '<lb>'] },
  { q: 'What is the correct tag for a paragraph?', a: ['<p>', '<div>', '<span>'] },
  { q: 'Which tag is used for an image?', a: ['<img>', '<src>', '<pic>'] },
  { q: 'What does CSS stand for?', a: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets'] },
  { q: 'Which CSS property changes text color?', a: ['color', 'font-color', 'text-style'] },
  { q: 'How do you make text bold in CSS?', a: ['font-weight: bold', 'text-style: bold', 'font-style: bold'] },
  { q: 'Which property changes background color?', a: ['background-color', 'color', 'bg-color'] },
  { q: 'Which CSS property controls text size?', a: ['font-size', 'text-size', 'size'] },
  { q: 'What is the file extension for JavaScript?', a: ['.js', '.java', '.script'] },
  { q: 'Which keyword declares a variable?', a: ['let', 'var', 'const'] },
  { q: 'What is a boolean value?', a: ['True or False', 'A whole number', 'A text string'] },
  { q: 'How do you start a "for" loop?', a: ['for (i = 0; ...)', 'loop (i = 0; ...)', 'while (i = 0; ...)'] },
  { q: 'What is the result of 1 + 1 in JS?', a: ['2', '11', '0'] },
  { q: 'Which symbol is used for comments in JS?', a: ['//', '#', '--'] },
  { q: 'What is the "brain" of a computer?', a: ['CPU', 'RAM', 'Hard Drive'] },
  { q: 'What does RAM stand for?', a: ['Random Access Memory', 'Read All Memory', 'Run Active Module'] },
  { q: 'Which is an input device?', a: ['Mouse', 'Monitor', 'Speaker'] },
  { q: 'Which is an output device?', a: ['Printer', 'Keyboard', 'Microphone'] },
  { q: 'What does USB stand for?', a: ['Universal Serial Bus', 'United Serial Base', 'Universal System Board'] },
  { q: 'What is the main screen of a computer called?', a: ['Desktop', 'Dashboard', 'Wall'] },
  { q: 'What is a "bug" in a program?', a: ['An error', 'A feature', 'A physical insect'] },
  { q: 'What do you use to browse the internet?', a: ['Web Browser', 'Search Engine', 'Social Media'] },
  { q: 'Which is a web browser?', a: ['Chrome', 'Google', 'Windows'] },
  { q: 'What is "WiFi"?', a: ['Wireless internet', 'Wired internet', 'Web Filter'] },
  { q: 'What does "URL" stand for?', a: ['Uniform Resource Locator', 'Universal Road Line', 'User Remote Link'] },
  { q: 'Which key is used to capitalize letters?', a: ['Shift', 'Alt', 'Ctrl'] },
  { q: 'What is a "Laptop"?', a: ['Portable computer', 'Stationary computer', 'Phone'] },
  { q: 'Which company makes the iPhone?', a: ['Apple', 'Samsung', 'Microsoft'] },
  { q: "What is the name of Google's OS for phones?", a: ['Android', 'iOS', 'Windows'] },
  { q: 'What is a "Smartphone"?', a: ['Phone with internet', 'Dumb phone', 'Landline'] },
  { q: 'What does "app" stand for?', a: ['Application', 'Apple', 'Appendix'] },
  { q: 'Which button closes a window on Windows?', a: ['X', '-', 'O'] },
  { q: 'What is a "Password"?', a: ['Secret code', 'Public name', 'User email'] },
  { q: 'What is "Spam" in email?', a: ['Junk mail', 'Important mail', 'Deleted mail'] },
  { q: 'What is a "Folder" used for?', a: ['Organizing files', 'Playing music', 'Editing photos'] },
  { q: 'What is the "Trash" or "Recycle Bin"?', a: ['Where deleted files go', 'Where apps are installed', 'Where photos are saved'] },
  { q: 'What is "Downloading"?', a: ['Saving from internet', 'Sending to internet', 'Deleting from computer'] },
  { q: 'What is "Uploading"?', a: ['Sending to internet', 'Saving from internet', 'Turning off PC'] },
  { q: 'What is a "Pixel"?', a: ['Smallest part of image', 'A type of video', 'A computer cable'] },
  { q: 'What is "Bluetooth"?', a: ['Short-range wireless', 'Long-range internet', 'Blue screen error'] },
  { q: 'What does "AI" stand for?', a: ['Artificial Intelligence', 'Auto Interface', 'Apple Intelligence'] },
  { q: 'Which device is used to type?', a: ['Keyboard', 'Mouse', 'Monitor'] },
  { q: 'What is a "Touchscreen"?', a: ['Screen you touch', 'Screen you talk to', 'Screen with buttons'] },
  { q: 'What is "The Cloud"?', a: ['Online storage', 'Weather forecast', 'Computer fan'] },
  { q: 'What is an "Icon" on a desktop?', a: ['Small picture for app', 'A text file', 'A mouse cursor'] },
  { q: 'What does "OS" stand for?', a: ['Operating System', 'Open Source', 'Office Suite'] },
  { q: 'Which is an Operating System?', a: ['Windows', 'Office', 'Chrome'] },
  { q: 'What is a "Cursor"?', a: ['Mouse pointer', 'Keyboard key', 'Screen light'] },
  { q: 'What is "Social Media"?', a: ['Websites to connect', 'News websites', 'Games'] },
  { q: 'What is a "Hashtag"?', a: ['# symbol', '@ symbol', '$ symbol'] },
  { q: 'What is an "Emoji"?', a: ['Small smiley/icon', 'A computer virus', 'A type of code'] },
  { q: 'What is "Streaming"?', a: ['Watching video live', 'Downloading a file', 'Printing a page'] },
  { q: 'What is a "Monitor"?', a: ['Computer screen', 'Computer mouse', 'Computer cable'] },
  { q: 'What is a "Speaker"?', a: ['Device for sound', 'Device for light', 'Device for typing'] },
  { q: 'What is a "Printer"?', a: ['Puts text on paper', 'Puts light on screen', 'Records voice'] },
  { q: 'What is a "Scanner"?', a: ['Copies paper to PC', 'Plays music', 'Turns off PC'] },
  { q: 'What is a "Webcam"?', a: ['Camera for PC', 'Microphone for PC', 'Mouse for PC'] },
  { q: 'What is a "Microphone"?', a: ['Records sound', 'Plays sound', 'Shows images'] },
  { q: 'What is "Hardware"?', a: ['Physical parts', 'Computer programs', 'Internet speed'] },
  { q: 'What is "Software"?', a: ['Computer programs', 'Physical parts', 'Mouse pads'] },
  { q: 'What is "Coding"?', a: ['Writing instructions', 'Drawing pictures', 'Playing games'] },
  { q: 'What is a "Programmer"?', a: ['Person who codes', 'Person who fixes PCs', 'Person who sells PCs'] },
  { q: 'Which is a coding language?', a: ['Python', 'English', 'Spanish'] },
  { q: 'What is "Binary"?', a: ['Language of 0s and 1s', 'Language of A and B', 'Language of images'] },
  { q: 'What is a "Bit"?', a: ['Smallest unit of data', 'A type of app', 'A computer part'] },
  { q: 'How many bits in a Byte?', a: ['8', '10', '100'] },
  { q: 'What is "1GB" equal to?', a: ['1024MB', '100MB', '10MB'] },
  { q: 'What is a "Database"?', a: ['Organized data store', 'A music player', 'A screen saver'] },
  { q: 'What is a "Server"?', a: ['Computer serving data', 'A kitchen tool', 'A type of monitor'] },
  { q: 'What is "The Internet"?', a: ['Global network', 'A single website', 'A search engine'] },
  { q: 'What is an "IP Address"?', a: ['Network ID', 'Home address', 'Email address'] },
  { q: 'What does "HTTP" stand for?', a: ['Hypertext Transfer Protocol', 'Hyper Tool Text Program', 'High Tech Text Process'] },
  { q: 'What is "HTTPS"?', a: ['Secure web protocol', 'Fast web protocol', 'Short web protocol'] },
  { q: 'What is a "Router"?', a: ['Directs internet traffic', 'Types on screen', 'Prints files'] },
  { q: 'What is "Modem"?', a: ['Connects to internet', 'Speaks to user', 'Saves photos'] },
  { q: 'What is an "Email"?', a: ['Electronic mail', 'Electric mail', 'Easy mail'] },
  { q: 'What does "@" mean in email?', a: ['At', 'And', 'All'] },
  { q: 'What is a "Domain Name"?', a: ['Website address', 'Your user name', 'Your password'] },
  { q: 'Which is a domain suffix?', a: ['.com', '.web', '.site1'] },
  { q: 'What is "Google"?', a: ['Search engine', 'Social network', 'Antivirus'] },
  { q: 'What is "YouTube"?', a: ['Video sharing site', 'Photo editing site', 'Coding site'] },
  { q: 'What is "Amazon"?', a: ['Online store', 'Online game', 'Online bank'] },
  { q: 'What is "Facebook"?', a: ['Social network', 'Hardware store', 'Search engine'] },
  { q: 'What is "Twitter"?', a: ['Social network', 'Music player', 'Web browser'] },
  { q: 'What is "Instagram"?', a: ['Photo sharing app', 'Word processor', 'Email provider'] },
  { q: 'What is "Netflix"?', a: ['Movie streaming', 'Game console', 'Coding platform'] },
  { q: 'What is "Spotify"?', a: ['Music streaming', 'Social network', 'Photo editor'] },
  { q: 'What is "WhatsApp"?', a: ['Messaging app', 'Game', 'Website builder'] },
  { q: 'What is "Zoom"?', a: ['Video calling', 'Photo zooming', 'Fast internet'] },
  { q: 'What is "Microsoft Office"?', a: ['Productivity apps', 'Operating system', 'Hardware brand'] },
  { q: 'Which app is for writing text?', a: ['Word', 'Excel', 'PowerPoint'] },
  { q: 'Which app is for spreadsheets?', a: ['Excel', 'Word', 'Outlook'] },
  { q: 'Which app is for presentations?', a: ['PowerPoint', 'Excel', 'Word'] },
  { q: 'What is "PDF"?', a: ['Fixed document format', 'Editable text file', 'Image file'] },
  { q: 'What is a "Screenshot"?', a: ['Picture of screen', 'Video of screen', 'Text of screen'] },
  { q: 'What is "Rebooting"?', a: ['Restarting PC', 'Deleting files', 'Cleaning screen'] },
  { q: 'What is "Logging In"?', a: ['Entering credentials', 'Turning on power', 'Closing an app'] },
  { q: 'What is a "User Name"?', a: ['Your ID for an account', 'Your real name', 'Your password'] },
  { q: 'What is "2FA"?', a: ['Two-factor auth', 'Double storage', 'Fast access'] },
  { q: 'What is a "Virus"?', a: ['Harmful software', 'Physical bug', 'A fast app'] },
  { q: 'What is "Antivirus"?', a: ['Software that blocks viruses', 'A type of virus', 'Internet speed tool'] },
  { q: 'What is a "Firewall"?', a: ['Network security', 'Wall of fire', 'Computer fan'] },
  { q: 'What is "Hacking"?', a: ['Unauthorized access', 'Typing fast', 'Playing games'] },
  { q: 'What is "Phishing"?', a: ['Fake emails to steal info', 'Catching fish', 'Searching internet'] },
  { q: 'What is "Encryption"?', a: ['Scrambling data for safety', 'Deleting data', 'Copying data'] },
  { q: 'What is "Backup"?', a: ['Copy of data for safety', 'Moving backward', 'Deleting old files'] },
  { q: 'What is an "External Hard Drive"?', a: ['Portable storage', 'Part of monitor', 'Internal RAM'] },
  { q: 'What is a "Flash Drive"?', a: ['Small portable storage', 'A fast camera', 'A bright light'] },
  { q: 'What does "SSD" stand for?', a: ['Solid State Drive', 'Super Speed Data', 'Small Storage Device'] },
  { q: 'What is a "Motherboard"?', a: ['Main circuit board', 'Monitor case', 'Battery pack'] },
  { q: 'What is a "Graphics Card"?', a: ['Processes images', 'Prints photos', 'Saves text'] },
  { q: 'What is a "Network"?', a: ['Connected computers', 'A single computer', 'A computer cable'] },
  { q: 'What is "Bandwidth"?', a: ['Internet capacity', 'A music band', 'Monitor width'] },
  { q: 'What is "Latency"?', a: ['Network delay', 'Memory size', 'Battery life'] },
  { q: 'What is "Ping"?', a: ['Network speed test', 'A sound', 'A game'] },
  { q: 'What is "4G" or "5G"?', a: ['Mobile network speeds', 'Computer weight', 'Phone storage'] },
  { q: 'What is "Ethernet"?', a: ['Wired network cable', 'Wireless network', 'Type of mouse'] },
  { q: 'What is "HTML5"?', a: ['Newest HTML version', 'A type of phone', 'A game console'] },
  { q: 'What is a "Hyperlink"?', a: ['Clickable link', 'A fast game', 'A type of code'] },
  { q: 'What is a "Tag" in HTML?', a: ['Code like <p>', 'A price label', 'A search term'] },
  { q: 'What is an "Attribute" in HTML?', a: ['Extra info like href', 'A type of font', 'A color'] },
  { q: 'Which tag is for a list item?', a: ['<li>', '<ul>', '<ol>'] },
  { q: 'Which tag is for a link?', a: ['<a>', '<link>', '<href>'] },
  { q: 'How do you center text in CSS?', a: ['text-align: center', 'align: center', 'middle: center'] },
  { q: 'Which CSS property adds space outside?', a: ['margin', 'padding', 'border'] },
  { q: 'Which CSS property adds space inside?', a: ['padding', 'margin', 'border'] },
  { q: 'How do you make text italic in CSS?', a: ['font-style: italic', 'text-style: italic', 'font-weight: italic'] },
  { q: 'What is the correct way to add a comment in CSS?', a: ['/* comment */', '// comment', '# comment'] },
  { q: 'What does "JavaScript" do?', a: ['Makes pages interactive', 'Styles the page', 'Structure of page'] },
  { q: 'How do you show an alert in JS?', a: ['alert("Hi")', 'msg("Hi")', 'print("Hi")'] },
  { q: 'What is "console.log" used for?', a: ['Debugging/Testing', 'Showing alerts', 'Changing colors'] },
  { q: 'Which is used to select an ID in CSS?', a: ['#', '.', '@'] },
  { q: 'Which is used to select a Class in CSS?', a: ['.', '#', '$'] },
  { q: 'What is the default text color?', a: ['Black', 'White', 'Blue'] },
  { q: 'What is "Open Source"?', a: ['Free public code', 'Closed private code', 'Old code'] },
  { q: 'What is "GitHub"?', a: ['Platform to share code', 'A social network', 'A game site'] },
  { q: 'What is "Python"?', a: ['Coding language', 'A type of snake', 'A web browser'] },
  { q: 'What is "Java"?', a: ['Coding language', 'A type of coffee', 'A screen brand'] },
  { q: 'What is "C++"?', a: ['Coding language', 'A grade in school', 'A battery size'] },
  { q: 'What is a "Loop"?', a: ['Repeating code', 'Ending code', 'Deleting code'] },
  { q: 'What is a "Function"?', a: ['Reusable block of code', 'A party', 'A type of variable'] },
  { q: 'What is an "Array"?', a: ['List of items', 'A single number', 'A text string'] },
  { q: 'What is a "String"?', a: ['Text data', 'A piece of yarn', 'A number'] },
  { q: 'What is a "Number" data type?', a: ['Digits like 10', 'Text like "Ten"', 'True/False'] },
  { q: 'What is "Input"?', a: ['Data going into PC', 'Data coming out of PC', 'Powering off'] },
  { q: 'What is "Output"?', a: ['Data coming out of PC', 'Data going into PC', 'Charging battery'] },
  { q: 'What is "Processing"?', a: ['Computer thinking', 'Computer sleeping', 'Computer off'] },
  { q: 'What is "Storage"?', a: ['Saving data', 'Showing data', 'Sending data'] },
  { q: 'What is a "Hard Drive"?', a: ['Long term storage', 'A type of mouse', 'Short term memory'] },
  { q: 'What is "USB-C"?', a: ['Newer USB shape', 'Old USB shape', 'A battery type'] },
  { q: 'What is "HDMI"?', a: ['Video/Audio cable', 'Internet cable', 'Power cable'] },
  { q: 'What is "VGA"?', a: ['Old video cable', 'New video cable', 'Power cable'] },
  { q: 'What is "GPS"?', a: ['Location system', 'Game system', 'Payment system'] },
  { q: 'What is a "Search Engine"?', a: ['Site to find info', 'Site to buy stuff', 'Site to play games'] },
  { q: 'Which is a search engine?', a: ['Bing', 'Apple', 'Dell'] },
  { q: 'What is "Wiki"?', a: ['Info site (user edited)', 'Personal blog', 'News site'] },
  { q: 'What is "Wikipedia"?', a: ['Online encyclopedia', 'Online store', 'Online game'] },
  { q: 'What is "A Blog"?', a: ['Online journal/diary', 'Search engine', 'Social network'] },
  { q: 'What is a "Vlog"?', a: ['Video blog', 'Voice blog', 'Virtual blog'] },
  { q: 'What is "Podcasting"?', a: ['Audio show', 'Video show', 'Picture show'] },
  { q: 'What is "TikTok"?', a: ['Short video app', 'Music player', 'Search engine'] },
  { q: 'What is "Snapchat"?', a: ['Photo messaging', 'Antivirus', 'Web browser'] },
  { q: 'What is "LinkedIn"?', a: ['Professional network', 'Game network', 'Music network'] },
  { q: 'What is "Pinterest"?', a: ['Image discovery', 'Video streaming', 'Email provider'] },
  { q: 'What is "Reddit"?', a: ['Discussion forum', 'Search engine', 'Web browser'] },
  { q: 'What is "E-commerce"?', a: ['Buying/Selling online', 'Email for business', 'Easy commerce'] },
  { q: 'What is "PayPal"?', a: ['Online payment', 'Online friend', 'Online game'] },
  { q: 'What is "Bitcoin"?', a: ['Digital currency', 'Physical coin', 'Bank name'] },
  { q: 'What is "NFT"?', a: ['Digital collectible', 'A new file', 'A type of virus'] },
  { q: 'What is "Cybersecurity"?', a: ['Protecting systems', 'Building computers', 'Playing games'] },
  { q: 'What is "Data Privacy"?', a: ['Keeping info safe', 'Sharing info', 'Deleting info'] },
  { q: 'What is "Malware"?', a: ['Bad software', 'Good software', 'Medium software'] },
  { q: 'What is "Ransomware"?', a: ['Locks files for money', 'Speeds up computer', 'Deletes junk'] },
  { q: 'What is "Spyware"?', a: ['Steals information', 'Plays music', 'Antivirus'] },
  { q: 'What is "Adware"?', a: ['Shows annoying ads', 'Blocks ads', 'Plays games'] },
  { q: 'What is a "Trojan"?', a: ['Virus hidden in app', 'Type of mouse', 'Web browser'] },
  { q: 'What is "Incognito Mode"?', a: ['Private browsing', 'Faster browsing', 'Secure browsing'] },
  { q: 'What is a "Cookie"?', a: ['Site preference data', 'A snack', 'A virus'] },
  { q: 'What is "Clear Cache"?', a: ['Deleting temp files', 'Deleting photos', 'Deleting OS'] },
  { q: 'What is "Maximize"?', a: ['Make window full screen', 'Make window small', 'Close window'] },
  { q: 'What is "Minimize"?', a: ['Hide window to taskbar', 'Close window', 'Delete window'] },
  { q: 'What is "Taskbar"?', a: ['Bottom bar for apps', 'Top bar for titles', 'Sidebar for links'] },
  { q: 'What is "Start Menu"?', a: ['Where apps are found', 'Where games start', 'Where internet is'] },
  { q: 'What is "File Explorer"?', a: ['App to find files', 'Web browser', 'Email app'] },
  { q: 'What is "Notepad"?', a: ['Simple text editor', 'Drawing app', 'Music player'] },
  { q: 'What is "Paint"?', a: ['Drawing app', 'Text editor', 'Video player'] },
  { q: 'What is "Calculator"?', a: ['Math app', 'Music app', 'Game app'] },
  { q: 'What is "Airplane Mode"?', a: ['Turns off wireless', 'Speeds up PC', 'Plays flight game'] },
  { q: 'What is "Dark Mode"?', a: ['Dark background colors', 'Turning off monitor', 'Night time only'] },
  { q: 'What is "Font"?', a: ['Style of text', 'Size of text', 'Color of text'] },
  { q: 'What is "Bold"?', a: ['Thick text', 'Thin text', 'Slanted text'] },
  { q: 'What is "Italic"?', a: ['Slanted text', 'Thick text', 'Underlined text'] },
  { q: 'What is "Copy"?', a: ['Ctrl + C', 'Ctrl + V', 'Ctrl + X'] },
  { q: 'What is "Paste"?', a: ['Ctrl + V', 'Ctrl + C', 'Ctrl + X'] },
  { q: 'What is "Cut"?', a: ['Ctrl + X', 'Ctrl + C', 'Ctrl + V'] },
  { q: 'What is "Undo"?', a: ['Ctrl + Z', 'Ctrl + Y', 'Ctrl + A'] },
  { q: 'What is "Save"?', a: ['Ctrl + S', 'Ctrl + P', 'Ctrl + O'] },
  { q: 'What is "Select All"?', a: ['Ctrl + A', 'Ctrl + S', 'Ctrl + D'] },
  { q: 'What is "Find"?', a: ['Ctrl + F', 'Ctrl + G', 'Ctrl + H'] },
  { q: 'What is "F5"?', a: ['Refresh page', 'Close page', 'Save page'] },
  { q: 'What is "API"?', a: ['App interface', 'A type of game', 'A computer part'] },
  { q: 'What is "JSON"?', a: ['Data format', 'Coding language', 'Web browser'] },
  { q: 'What is "Markdown"?', a: ['Simple text formatting', 'A search engine', 'A browser'] },
  { q: 'What is "WordPress"?', a: ['Website builder', 'Word processor', 'Email app'] },
  { q: 'What is "Photoshop"?', a: ['Image editor', 'Word editor', 'Web browser'] },
  { q: 'What is "Chrome"?', a: ['Google browser', 'Apple browser', 'Microsoft browser'] },
  { q: 'What is "Firefox"?', a: ['Mozilla browser', 'Google browser', 'Apple browser'] },
  { q: 'What is "Safari"?', a: ['Apple browser', 'Google browser', 'Mozilla browser'] },
  { q: 'What is "Edge"?', a: ['Microsoft browser', 'Google browser', 'Mozilla browser'] },
  { q: 'What is "DuckDuckGo"?', a: ['Privacy search engine', 'Social network', 'Web browser'] },
  { q: 'What is "Stack Overflow"?', a: ['Q&A for coders', 'A math site', 'A game site'] },
  // --- Python & Core Programming ---
  { q: 'Which keyword is used to define a function in Python?', a: ['def', 'function', 'fun'] },
  { q: 'What data type is immutable in Python?', a: ['Tuple', 'List', 'Dictionary'] },
  { q: 'Which Python library is widely used for data manipulation?', a: ['Pandas', 'Flask', 'Django'] },
  { q: 'What does "len()" do in Python?', a: ['Returns the length of an object', 'Finds the lowest number', 'Loops through an array'] },
  { q: 'What symbol is used for a single-line comment in Python?', a: ['#', '//', '/*'] },
  { q: 'What is the correct file extension for Python files?', a: ['.py', '.python', '.pt'] },
  { q: 'Which data structure uses key-value pairs?', a: ['Dictionary', 'List', 'Tuple'] },
  { q: 'How do you insert an item at the end of a Python list?', a: ['append()', 'insert()', 'push()'] },
  { q: 'What is a boolean?', a: ['True or False', 'A decimal number', 'Text data'] },
  { q: 'What does "PEP 8" refer to?', a: ['Python style guide', 'A Python library', 'A framework'] },

  // --- SQL & Database Management ---
  { q: 'What does SQL stand for?', a: ['Structured Query Language', 'Strong Question Language', 'Standard Query Logic'] },
  { q: 'Which command is used to extract data from a database?', a: ['SELECT', 'GET', 'EXTRACT'] },
  { q: 'Which SQL clause filters records?', a: ['WHERE', 'FILTER', 'MATCH'] },
  { q: 'What is a Primary Key?', a: ['A unique identifier for a record', 'The first column in a table', 'A password for the database'] },
  { q: 'What does a JOIN do in SQL?', a: ['Combines rows from two or more tables', 'Deletes duplicate rows', 'Creates a new table'] },
  { q: 'Which normal form eliminates transitive functional dependencies?', a: ['3NF (Third Normal Form)', '1NF (First Normal Form)', '2NF (Second Normal Form)'] },
  { q: 'What is a Foreign Key?', a: ['A field linking to a primary key in another table', 'An external database connection', 'A key used for encryption'] },
  { q: 'Which command removes a table completely?', a: ['DROP', 'DELETE', 'TRUNCATE'] },
  { q: 'What does the COUNT() function do?', a: ['Returns the number of rows', 'Adds all numeric values together', 'Finds the highest value'] },
  { q: 'What does DBMS stand for?', a: ['Database Management System', 'Data Block Memory System', 'Digital Base Mapping System'] },

  // --- Machine Learning & AI ---
  { q: 'Which model is used to predict a continuous numerical value?', a: ['Multiple Linear Regression', 'Logistic Regression', 'K-Means Clustering'] },
  { q: 'Which model is primarily used for binary classification?', a: ['Logistic Regression', 'Linear Regression', 'Principal Component Analysis'] },
  { q: 'What is an ensemble learning method that uses multiple decision trees?', a: ['Random Forest', 'Naive Bayes', 'Support Vector Machine'] },
  { q: 'Which algorithm is known for highly optimized gradient boosting?', a: ['XGBoost', 'K-Nearest Neighbors', 'Decision Tree'] },
  { q: 'What does YOLO stand for in object detection?', a: ['You Only Look Once', 'Your Object Locator Online', 'Yellow Orange Light Optics'] },
  { q: 'What is "overfitting" in machine learning?', a: ['Model memorizes training data but fails on new data', 'Model is too simple to learn anything', 'Model trains too fast'] },
  { q: 'What is the purpose of a "test set"?', a: ['To evaluate the final model accuracy', 'To train the model parameters', 'To clean the data'] },
  { q: 'Which metric evaluates classification models by plotting true positive vs false positive rates?', a: ['ROC Curve', 'R-Squared', 'Mean Absolute Error'] },
  { q: 'What is Natural Language Processing (NLP)?', a: ['AI understanding human language', 'A coding language', 'A database format'] },
  { q: 'In an artificial neural network, what are the hidden layers?', a: ['Layers between input and output', 'Deleted layers of data', 'Encrypted security layers'] },

  // --- Operations Research & Business Tech ---
  { q: 'Which mathematical method is used to achieve the best outcome in a mathematical model?', a: ['Linear Programming', 'Quantum Computing', 'Web Scraping'] },
  { q: 'What Excel add-in is heavily used for solving optimization problems?', a: ['Solver', 'Power Pivot', 'VBA'] },
  { q: 'In Linear Programming, what is the goal you want to maximize or minimize called?', a: ['Objective Function', 'Constraint', 'Variable'] },
  { q: 'What are the restrictions or limits in an optimization problem called?', a: ['Constraints', 'Objectives', 'Parameters'] },
  { q: 'What technology underpins most cryptocurrencies?', a: ['Blockchain', 'Cloud Computing', 'Virtual Reality'] },
  { q: 'What does ROI stand for in business?', a: ['Return on Investment', 'Rate of Inflation', 'Risk of Inventory'] },
  { q: 'What is the intersection of financial services and technology called?', a: ['FinTech', 'HealthTech', 'EdTech'] },
  { q: 'Which function finds a value in a table in modern Excel?', a: ['XLOOKUP', 'IFERROR', 'CONCATENATE'] },
  { q: 'What is Product Mix Optimization?', a: ['Determining the most profitable combination of products to make', 'Mixing colors for marketing', 'Combining two companies'] },
  { q: 'What does ERP stand for?', a: ['Enterprise Resource Planning', 'Electronic Route Path', 'Employee Relations Portal'] },

  // --- General Web & Coding ---
  { q: 'What does CSS control on a webpage?', a: ['Presentation and styling', 'Database connections', 'Server logic'] },
  { q: 'Which HTML tag creates a hyperlink?', a: ['<a>', '<link>', '<href>'] },
  { q: 'What does the "DOM" stand for in web development?', a: ['Document Object Model', 'Data Oriented Module', 'Digital Object Memory'] },
  { q: 'What does an API do?', a: ['Allows two software programs to communicate', 'Protects a computer from viruses', 'Stores database files'] },
  { q: 'Which status code means "Not Found"?', a: ['404', '200', '500'] },
  { q: 'What is JSON?', a: ['A lightweight data-interchange format', 'A programming language', 'A web browser'] },
  { q: 'What does HTTP stand for?', a: ['HyperText Transfer Protocol', 'HyperText Transmission Process', 'High Tech Transfer Protocol'] },
  { q: 'What is a "frontend" developer primarily concerned with?', a: ['User interface and experience', 'Database management', 'Server security'] },
  { q: 'Which CSS property makes a layout flexible and responsive?', a: ['Flexbox', 'Position: Absolute', 'Float'] },
  { q: 'What is the standard port for HTTPS?', a: ['443', '80', '21'] },

  // --- Cybersecurity & Networking ---
  { q: 'What is a DDoS attack?', a: ['Overwhelming a server with traffic', 'Stealing passwords', 'Deleting a database'] },
  { q: 'What does a VPN do?', a: ['Encrypts your internet connection', 'Speeds up your computer', 'Blocks all advertisements'] },
  { q: 'What is a MAC address?', a: ['A unique hardware identifier for a network device', 'An Apple computer IP', 'A website domain'] },
  { q: 'What does DNS stand for?', a: ['Domain Name System', 'Data Network Service', 'Digital Name Server'] },
  { q: 'What is the purpose of a Firewall?', a: ['To monitor and filter network traffic', 'To speed up the internet', 'To store backup files'] },
  { q: 'What is phishing?', a: ['Fraudulent communication to steal data', 'A type of computer virus', 'Scanning a network'] },
  { q: 'What is a "zero-day" exploit?', a: ['An attack on a vulnerability unknown to the software maker', 'An attack that lasts 0 days', 'A virus that deletes the C: drive'] },
  { q: 'What does URL stand for?', a: ['Uniform Resource Locator', 'Universal Routing Link', 'User Request Line'] },
  { q: 'What is a "White Hat" hacker?', a: ['An ethical hacker who improves security', 'A malicious cybercriminal', 'A hacker who only targets banks'] },
  { q: 'Which protocol is used to send email?', a: ['SMTP', 'FTP', 'SSH'] },

  // --- Computer Hardware ---
  { q: 'Which component is considered the "brain" of the computer?', a: ['CPU', 'GPU', 'PSU'] },
  { q: 'What is volatile memory that loses data when powered off?', a: ['RAM', 'ROM', 'SSD'] },
  { q: 'What does GPU stand for?', a: ['Graphics Processing Unit', 'General Power Unit', 'Global Processing Utility'] },
  { q: 'Which storage type has no moving physical parts?', a: ['SSD (Solid State Drive)', 'HDD (Hard Disk Drive)', 'Magnetic Tape'] },
  { q: 'What is the main circuit board of a computer called?', a: ['Motherboard', 'Breadboard', 'Logic Board'] },
  { q: 'What does PSU stand for?', a: ['Power Supply Unit', 'Processing System Unit', 'Primary Storage Utility'] },
  { q: 'What is the purpose of thermal paste?', a: ['To improve heat transfer between CPU and cooler', 'To glue components to the motherboard', 'To conduct electricity'] },
  { q: 'Which port is commonly used for high-definition video and audio?', a: ['HDMI', 'USB-A', 'Ethernet'] },
  { q: 'What does "Hz" measure in a monitor?', a: ['Refresh rate', 'Resolution size', 'Color depth'] },
  { q: 'What is a peripheral device?', a: ['An external device like a mouse or keyboard', 'The computer case', 'The operating system'] },

  // --- Tech History & Trivia ---
  { q: 'Who is considered the first computer programmer?', a: ['Ada Lovelace', 'Alan Turing', 'Bill Gates'] },
  { q: 'Which company developed the first graphical user interface (GUI) with a mouse?', a: ['Xerox', 'Apple', 'Microsoft'] },
  { q: 'What was the name of the first electronic general-purpose computer?', a: ['ENIAC', 'UNIVAC', 'Macintosh'] },
  { q: 'In what year was the first iPhone released?', a: ['2007', '2005', '2010'] },
  { q: 'Who created the World Wide Web?', a: ['Tim Berners-Lee', 'Steve Jobs', 'Mark Zuckerberg'] },
  { q: 'What is the name of Linux mascot?', a: ['Tux the Penguin', 'Gopher', 'Beastie'] },
  { q: 'What was Google’s original name?', a: ['BackRub', 'SearchIt', 'WebCrawler'] },
  { q: 'Which programming language is named after a British comedy group?', a: ['Python', 'Ruby', 'Java'] },
  { q: 'What does "WiFi" stand for?', a: ['It doesn’t stand for anything', 'Wireless Fidelity', 'Wide Frequency'] },
  { q: 'Who is the creator of the Python programming language?', a: ['Guido van Rossum', 'Linus Torvalds', 'James Gosling'] },

  // --- Mobile & App Dev ---
  { q: 'What programming language is primarily used for Android development?', a: ['Kotlin', 'Swift', 'Objective-C'] },
  { q: 'What programming language is primarily used for iOS development?', a: ['Swift', 'Java', 'C#'] },
  { q: 'Which framework allows you to build apps for both iOS and Android using a single codebase?', a: ['React Native', 'Django', 'Spring Boot'] },
  { q: 'What does APK stand for?', a: ['Android Package Kit', 'Application Programming Key', 'Apple Portable Kit'] },
  { q: 'Which company developed the Flutter UI toolkit?', a: ['Google', 'Meta', 'Microsoft'] },
  { q: 'What is responsive design?', a: ['Designing interfaces that adapt to different screen sizes', 'Designing apps that load quickly', 'Designing apps that talk to users'] },
  { q: 'What is an SDK?', a: ['Software Development Kit', 'System Design Key', 'Standard Data Kit'] },
  { q: 'Which operating system is based on the Linux kernel?', a: ['Android', 'iOS', 'Windows'] },
  { q: 'What is the process of finding and fixing errors in code called?', a: ['Debugging', 'Compiling', 'Rendering'] },
  { q: 'What does UI stand for?', a: ['User Interface', 'Unified Integration', 'User Index'] },

  // --- Potpourri ---
  { q: 'What does IoT stand for?', a: ['Internet of Things', 'Input Output Terminal', 'Internal Operating Tech'] },
  { q: 'What is GitHub?', a: ['A hosting platform for version control using Git', 'A new programming language', 'An operating system'] },
  { q: 'What does an IDE do?', a: ['Provides a comprehensive environment for software development', 'Cools down the computer', 'Creates database tables'] },
  { q: 'What does open-source mean?', a: ['The source code is freely available to modify and share', 'The software has no security', 'The code is written in a text file'] },
  { q: 'What is cloud computing?', a: ['Delivering computing services over the internet', 'Storing data on a weather balloon', 'Using localized servers only'] },
  { q: 'What does SaaS stand for?', a: ['Software as a Service', 'System as a Solution', 'Storage and Security'] },
  { q: 'What is a "commit" in Git?', a: ['Saving changes to the local repository', 'Deleting a file', 'Uploading to a server'] },
  { q: 'What is an algorithm?', a: ['A step-by-step set of instructions to solve a problem', 'A type of hardware', 'A computer virus'] },
  { q: 'What is a boolean operator?', a: ['AND, OR, NOT', '+, -, *', 'IF, THEN, ELSE'] },
  { q: 'What does "UX" stand for?', a: ['User Experience', 'User Execution', 'Universal XML'] },
  // --- Advanced Python & Data Structures (12th Standard) ---
  { q: 'What is the output of bool("False") in Python?', a: ['True', 'False', 'Error'] },
  { q: 'Which mode is used to open a binary file for appending in Python?', a: ['ab', 'a', 'wb+'] },
  { q: 'Which of the following is NOT a valid Python identifier?', a: ['1_variable', 'variable_1', '_variable'] },
  { q: 'What does the tell() method do in Python file handling?', a: ['Returns the current byte position in the file', 'Moves the file cursor', 'Closes the file stream'] },
  { q: 'Which exception is raised when a local or global name is not found?', a: ['NameError', 'TypeError', 'ValueError'] },
  { q: 'What is the worst-case time complexity of searching in a Binary Search Tree?', a: ['O(n)', 'O(log n)', 'O(n^2)'] },
  { q: 'What does the "yield" keyword do in Python?', a: ['Creates a generator function', 'Halts the program entirely', 'Returns a static value and exits'] },
  { q: 'What is the result of the bitwise operation 3 ^ 4 in Python?', a: ['7', '81', '12'] },
  { q: 'Which data structure operates on a LIFO (Last In, First Out) principle?', a: ['Stack', 'Queue', 'Linked List'] },
  { q: 'What is a "lambda" function in Python?', a: ['An anonymous single-expression function', 'A multi-line loop construct', 'A database querying tool'] },

  // --- Advanced SQL & RDBMS (12th Standard) ---
  { q: 'Which SQL clause restricts the output of a GROUP BY query?', a: ['HAVING', 'WHERE', 'ORDER BY'] },
  { q: 'What does the LIKE "%a_" pattern match in SQL?', a: ['Contains "a" as the second-to-last character', 'Starts with "a"', 'Ends with "a"'] },
  { q: 'Which of these is a Data Control Language (DCL) statement?', a: ['GRANT', 'UPDATE', 'DROP'] },
  { q: 'What is the result of a CROSS JOIN in SQL?', a: ['A Cartesian product of two tables', 'Only matching rows from both tables', 'All rows from the left table'] },
  { q: 'What does the "degree" of a relation refer to in a database?', a: ['Number of attributes (columns)', 'Number of tuples (rows)', 'Number of tables'] },
  { q: 'What does the "cardinality" of a relation refer to?', a: ['Number of tuples (rows)', 'Number of attributes (columns)', 'Number of primary keys'] },
  { q: 'Which constraint ensures a column will not accept duplicate values?', a: ['UNIQUE', 'NOT NULL', 'DEFAULT'] },
  { q: 'What is an "Alternate Key" in an RDBMS?', a: ['A candidate key not chosen as the primary key', 'A foreign key linking to another table', 'A key made of multiple columns'] },
  { q: 'Which SQL command permanently saves transaction changes?', a: ['COMMIT', 'SAVEPOINT', 'ROLLBACK'] },
  { q: 'Which normal form eliminates transitive functional dependencies?', a: ['3NF (Third Normal Form)', '2NF (Second Normal Form)', '1NF (First Normal Form)'] },

  // --- Computer Networking & Topologies ---
  { q: 'Which network topology requires a central controller or hub?', a: ['Star', 'Ring', 'Bus'] },
  { q: 'What does MAC stand for in networking?', a: ['Media Access Control', 'Multiple Access Channel', 'Memory Allocation Control'] },
  { q: 'Which OSI layer is responsible for logical addressing and routing?', a: ['Network Layer', 'Data Link Layer', 'Transport Layer'] },
  { q: 'Which transmission medium offers the highest bandwidth and speed?', a: ['Fiber Optic Cable', 'Coaxial Cable', 'Twisted Pair'] },
  { q: 'Which protocol resolves IP addresses to MAC addresses?', a: ['ARP (Address Resolution Protocol)', 'DNS', 'DHCP'] },
  { q: 'What is the standard port number for the FTP protocol?', a: ['21', '80', '25'] },
  { q: 'Which network device is used to amplify and regenerate a signal?', a: ['Repeater', 'Router', 'Switch'] },
  { q: 'Which protocol is standard for receiving incoming emails?', a: ['POP3', 'SMTP', 'HTTP'] },
  { q: 'What type of network connects devices over a very short distance, like Bluetooth?', a: ['PAN (Personal Area Network)', 'WAN', 'LAN'] },
  { q: 'What is a "subnet mask" used for?', a: ['Dividing an IP address into network and host parts', 'Hiding your IP address', 'Encrypting network traffic'] },

  // --- Boolean Algebra & Digital Logic ---
  { q: 'According to De Morgan\'s Law, what is the complement of (A + B)?', a: ['A\' . B\'', 'A\' + B\'', 'A . B'] },
  { q: 'Which logic gate outputs TRUE only if both inputs are TRUE?', a: ['AND', 'OR', 'XOR'] },
  { q: 'What is the canonical Sum of Products (SOP) form composed of?', a: ['Minterms', 'Maxterms', 'Don\'t Cares'] },
  { q: 'Which of the following is considered a "Universal Gate"?', a: ['NAND', 'XOR', 'OR'] },
  { q: 'How many cells are present in a 4-variable Karnaugh Map (K-map)?', a: ['16', '8', '4'] },
  { q: 'What is the binary equivalent of the decimal number 13?', a: ['1101', '1011', '1110'] },
  { q: 'In Boolean algebra, the principle of duality states that OR (+) is replaced by what?', a: ['AND (.)', 'NOT (\')', 'XOR'] },
  { q: 'What is the base (radix) of the hexadecimal number system?', a: ['16', '8', '2'] },
  { q: 'Which logic gate produces TRUE when the inputs are different?', a: ['XOR', 'XNOR', 'NAND'] },
  { q: 'According to the Idempotent Law in Boolean algebra, what does X + X equal?', a: ['X', '1', '2X'] },

  // --- Algorithms, O.R., and Machine Learning ---
  { q: 'What does "Big O Notation" describe in computer science?', a: ['Algorithm time and space complexity', 'Database storage capacity', 'Object-Oriented limits'] },
  { q: 'In Operations Research, which algorithm is used to solve Linear Programming problems?', a: ['Simplex Method', 'K-Means Clustering', 'Dijkstra\'s Algorithm'] },
  { q: 'What is "overfitting" in a Machine Learning model?', a: ['Memorizing training data but failing on unseen data', 'Training the model too fast', 'Using a model that is too simple'] },
  { q: 'What does SVM stand for in classification algorithms?', a: ['Support Vector Machine', 'Standard Variable Model', 'Simple Virtual Memory'] },
  { q: 'In OOP, what concept hides the complex internal implementation of a system?', a: ['Abstraction', 'Polymorphism', 'Inheritance'] },
  { q: 'What does Polymorphism mean in Object-Oriented Programming?', a: ['One interface with multiple implementations', 'Hiding data inside a class', 'Inheriting from multiple parents'] },
  { q: 'Which algorithm finds the shortest path between nodes in a graph?', a: ['Dijkstra\'s Algorithm', 'Bubble Sort', 'Linear Search'] },
  { q: 'What is an "epoch" in machine learning training?', a: ['One complete pass through the entire training dataset', 'The time it takes to compile code', 'A single node in a neural network'] },
  { q: 'What is the main function of a Compiler?', a: ['Translating high-level source code into machine code', 'Executing code line-by-line', 'Debugging syntax errors'] },
  { q: 'Which metric evaluates classification models using true positive and false positive rates?', a: ['ROC Curve (AUC)', 'R-Squared', 'Mean Absolute Error'] }
];

// ----------------------------------------------------------------------------
// TINY SYNTH — procedural SFX + looping music via the WebAudio API.
// No external audio files are required; this covers the "soundtrack" ask
// while keeping the project runnable out of the box. Swap `Synth` calls for
// this.sound.play(key) later if you add real audio assets.
// ----------------------------------------------------------------------------
class Synth {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.enabled = true;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = SETTINGS.masterVolume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freq, dur, type = 'sine', gain = 0.3, delay = 0) {
    if (!this.enabled) return;
    this.ensureCtx();
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  laneSwitch() { this.tone(520, 0.08, 'square', 0.15); }
  correct() { this.tone(660, 0.09, 'triangle', 0.25); this.tone(880, 0.12, 'triangle', 0.2, 0.06); }
  wrong() { this.tone(180, 0.25, 'sawtooth', 0.25); }
  win() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.25, i * 0.12));
  }
  lose() {
    [330, 260, 196, 130].forEach((f, i) => this.tone(f, 0.3, 'sawtooth', 0.2, i * 0.15));
  }

  startMusic() {
    this.ensureCtx();
    if (this.musicTimer) return;
    const bass = [110, 110, 146.83, 130.81];
    this.musicStep = 0;
    this.musicTimer = window.setInterval(() => {
      if (!this.enabled) return;
      const f = bass[this.musicStep % bass.length];
      this.tone(f, 0.35, 'sine', 0.08);
      this.tone(f * 1.5, 0.2, 'triangle', 0.04, 0.1);
      this.musicStep++;
    }, 450);
  }

  stopMusic() {
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

// ----------------------------------------------------------------------------
// PROCEDURAL TEXTURE GENERATION
// Builds every visual asset at runtime with Phaser.Graphics -> generateTexture
// so the game runs with zero external images. Replace with this.load.image(...)
// calls in preload() if/when you plug in real art.
// ----------------------------------------------------------------------------
function buildHeroTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const w = 120, h = 120;
  // legs (blue) - diving/crouched pose
  g.fillStyle(0x2b6cb0, 1);
  g.fillRoundedRect(w * 0.30, h * 0.55, 18, 45, 8);
  g.fillRoundedRect(w * 0.55, h * 0.58, 18, 42, 8);
  // torso (red)
  g.fillStyle(0xe63946, 1);
  g.fillRoundedRect(w * 0.28, h * 0.28, 64, 46, 16);
  // web pattern lines on torso
  g.lineStyle(2, 0x9c1c27, 0.8);
  g.beginPath();
  g.moveTo(w * 0.30, h * 0.30); g.lineTo(w * 0.85, h * 0.55);
  g.moveTo(w * 0.85, h * 0.30); g.lineTo(w * 0.30, h * 0.55);
  g.strokePath();
  // arms (blue)
  g.fillStyle(0x2b6cb0, 1);
  g.fillRoundedRect(w * 0.14, h * 0.30, 16, 40, 8);
  g.fillRoundedRect(w * 0.78, h * 0.26, 16, 40, 8);
  // head (red, round mask)
  g.fillStyle(0xe63946, 1);
  g.fillCircle(w * 0.6, h * 0.22, 26);
  // eyes (white lens shapes)
  g.fillStyle(0xffffff, 1);
  g.fillEllipse(w * 0.53, h * 0.20, 12, 16);
  g.fillEllipse(w * 0.68, h * 0.19, 12, 16);
  g.fillStyle(0x0f0f1e, 1);
  g.fillEllipse(w * 0.53, h * 0.20, 6, 9);
  g.fillEllipse(w * 0.68, h * 0.19, 6, 9);
  g.generateTexture('hero_tex', w, h);
  g.destroy();
}

function buildVillainTexture(scene) {
  // Neutral/white base so it can be recolored per-instance with setTint().
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const w = 120, h = 120;
  // wings (feather blades behind)
  g.fillStyle(0xffffff, 1);
  for (let i = 0; i < 6; i++) {
    const bx = w * 0.62 - i * 6;
    const by = h * 0.28 - i * 9;
    g.fillTriangle(bx, by, bx - 14, by - 34, bx + 6, by - 6);
  }
  // body (running pose)
  g.fillStyle(0xffffff, 1);
  g.fillRoundedRect(w * 0.34, h * 0.38, 34, 34, 10); // torso
  g.fillRoundedRect(w * 0.18, h * 0.60, 16, 34, 6);  // back leg
  g.fillRoundedRect(w * 0.44, h * 0.62, 16, 34, 6);  // front leg
  g.fillRoundedRect(w * 0.58, h * 0.40, 16, 30, 6);  // arm/fist
  // fist
  g.fillCircle(w * 0.68, h * 0.38, 10);
  // head
  g.fillCircle(w * 0.44, h * 0.24, 18);
  // beak
  g.fillTriangle(w * 0.56, h * 0.24, w * 0.72, h * 0.20, w * 0.56, h * 0.30);
  // white ruff collar
  g.fillStyle(0xf1f1f1, 1);
  g.fillEllipse(w * 0.40, h * 0.40, 26, 10);
  // eye (kept red regardless of tint — drawn after generateTexture separately is hard,
  // so approximate with a bright dot; tint will shift it slightly but stays readable)
  g.fillStyle(0xff2222, 1);
  g.fillCircle(w * 0.50, h * 0.22, 4);
  g.generateTexture('villain_tex', w, h);
  g.destroy();
}

function buildCrateTexture(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  const w = 220, h = 110;
  g.fillStyle(0x8b5a2b, 1);
  g.fillRoundedRect(0, 0, w, h, 10);
  g.fillStyle(0x6b431f, 1);
  g.fillRoundedRect(10, 10, w - 20, h - 20, 6);
  g.lineStyle(3, 0xd9a066, 1);
  g.strokeRoundedRect(0, 0, w, h, 10);
  g.strokeRoundedRect(10, 10, w - 20, h - 20, 6);
  g.generateTexture('crate_tex', w, h);
  g.destroy();
}

function buildCityLayerTexture(scene, key, opts) {
  // opts: { width, height, buildingColor, glowColors, seed }
  const { width, height, buildingColor, glowColors, seed } = opts;
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  // sky gradient approximated with stacked rects (Graphics has no linear-gradient fill)
  const bands = 10;
  for (let i = 0; i < bands; i++) {
    const t = i / (bands - 1);
    const top = Phaser.Display.Color.ValueToColor(0x0f0f1e);
    const bottom = Phaser.Display.Color.ValueToColor(0x2d1b4e);
    const c = Phaser.Display.Color.Interpolate.ColorWithColor(top, bottom, bands, i);
    g.fillStyle(Phaser.Display.Color.GetColor(c.r, c.g, c.b), 1);
    g.fillRect(0, (height / bands) * i, width, height / bands + 1);
  }

  // pseudo-random deterministic generator so the layer is stable
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  let x = 0;
  while (x < width) {
    const bw = 40 + rand() * 70;
    const bh = 120 + rand() * (height * 0.55);
    const by = height - bh;
    g.fillStyle(buildingColor, 1);
    g.fillRect(x, by, bw, bh);
    // spire on some buildings
    if (rand() > 0.6) {
      g.fillRect(x + bw / 2 - 3, by - 30, 6, 30);
    }
    // windows
    const cols = Math.max(2, Math.floor(bw / 14));
    const rows = Math.max(3, Math.floor(bh / 18));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() > 0.45) {
          const col = Phaser.Utils.Array.GetRandom(glowColors);
          g.fillStyle(col, 0.9);
          g.fillRect(x + 6 + c * 12, by + 10 + r * 16, 6, 8);
        }
      }
    }
    x += bw + 6;
  }

  g.generateTexture(key, width, height);
  g.destroy();
}

// ----------------------------------------------------------------------------
// MAIN SCENE
// ----------------------------------------------------------------------------
class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
    this.synth = new Synth();
  }

  preload() {
    this.load.image('hero_tex', 'assets/hero.png');
    this.load.image('villain_tex', 'assets/villain.png');
    this.load.image('city_bg', 'assets/city_background.png');
  }

  create() {
    const W = this.scale.width;
    const H = this.scale.height;
    this.W = W;
    this.H = H;

    // ---- Build procedural textures -----------------------------------
    buildCrateTexture(this);


    // ---- Parallax background ------------------------------------------
    const bgImg = this.textures.get('city_bg').getSourceImage();
    const bgScale = this.H / bgImg.height;
    
    this.bgFar = this.add.tileSprite(W / 2, H / 2, W, H, 'city_bg').setAlpha(0.4).setTileScale(bgScale, bgScale);
    this.bgMid = this.add.tileSprite(W / 2, H / 2, W, H, 'city_bg').setAlpha(0.7).setTileScale(bgScale, bgScale);
    this.bgNear = this.add.tileSprite(W / 2, H / 2, W, H, 'city_bg').setAlpha(1.0).setTileScale(bgScale, bgScale);

    // ---- Lane geometry ---------------------------------------------
    this.laneHeight = H / 3;
    this.laneY = [0, 1, 2].map((i) => this.laneHeight * i + this.laneHeight / 2);
    this.laneGraphics = this.add.graphics();
    this.drawLanes();

    // ---- Hero -----------------------------------------------------
    this.heroX = 200;
    this.currentLane = 1;
    this.hero = this.add.image(this.heroX, this.laneY[1], 'hero_tex')
      .setDisplaySize(120, 120)
      .setDepth(10);
    this.heroTrail = this.add.graphics().setDepth(9);

    // ---- Villain ----------------------------------------------------
    this.villain = this.add.image(1000, this.laneY[1], 'villain_tex')
      .setDisplaySize(120, 120)
      .setDepth(10);
    // Tint removed so your original art shines through!
    this.currentVillainName = 'Vulture';

    // ---- Crates group ------------------------------------------------
    this.crateContainers = []; // {container, image, textObj, lane, isCorrect, question, width}

    // ---- UI layer -----------------------------------------------------
    this.uiLayer = this.add.container(0, 0).setDepth(50);

    this.streakText = this.add.text(40, 20, 'STREAK: 0/5', {
      fontFamily: 'Arial Black, sans-serif', fontSize: '24px', color: '#ffffff',
    });
    this.uiLayer.add(this.streakText);

    this.livesGfx = this.add.graphics();
    this.uiLayer.add(this.livesGfx);

    this.questionBoxGfx = this.add.graphics();
    this.questionText = this.add.text(W / 2, 65, '', {
      fontFamily: 'Arial, sans-serif', fontSize: '26px', color: '#ffffff',
      align: 'center', wordWrap: { width: 940 },
    }).setOrigin(0.5);
    this.uiLayer.add(this.questionBoxGfx);
    this.uiLayer.add(this.questionText);

    this.meterGfx = this.add.graphics();
    this.meterLabels = this.add.text(0, 0, '', {}).setVisible(false); // placeholder container node
    this.uiLayer.add(this.meterGfx);
    this.escapeLabel = this.add.text(0, H - 90, 'ESCAPE', { fontFamily: 'Arial Black', fontSize: '16px', color: '#ffffff' }).setOrigin(0.5);
    this.catchLabel = this.add.text(0, H - 90, 'CATCH', { fontFamily: 'Arial Black', fontSize: '16px', color: '#ffffff' }).setOrigin(0.5);
    this.villainNameLabel = this.add.text(0, H - 90, '', { fontFamily: 'Arial Black', fontSize: '16px', color: '#32cd32' }).setOrigin(0.5);
    this.uiLayer.add([this.escapeLabel, this.catchLabel, this.villainNameLabel]);

    this.flashRect = this.add.rectangle(W / 2, H / 2, W, H, 0xffffff, 0).setDepth(90);

    // ---- Overlay (menu / win / lose) ------------------------------------
    this.overlayBg = this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.85).setDepth(100);
    this.overlayTitle = this.add.text(W / 2, H / 2 - 150, '', {
      fontFamily: 'Arial Black, sans-serif', fontSize: '56px', color: '#00f0ff', align: 'center',
    }).setOrigin(0.5).setDepth(101);
    this.overlaySub1 = this.add.text(W / 2, H / 2 - 40, '', {
      fontFamily: 'Arial, sans-serif', fontSize: '22px', color: '#ffffff', align: 'center', wordWrap: { width: W - 200 },
    }).setOrigin(0.5).setDepth(101);
    this.overlaySub2 = this.add.text(W / 2, H / 2 + 10, '', {
      fontFamily: 'Arial, sans-serif', fontSize: '22px', color: '#ffffff', align: 'center',
    }).setOrigin(0.5).setDepth(101);

    this.overlayBtn = this.add.rectangle(W / 2, H / 2 + 130, 300, 80, 0x00f0ff).setDepth(101).setInteractive({ useHandCursor: true });
    this.overlayBtnText = this.add.text(W / 2, H / 2 + 130, 'START GAME', {
      fontFamily: 'Arial Black, sans-serif', fontSize: '30px', color: '#0f0f1e',
    }).setOrigin(0.5).setDepth(102);

    this.overlayBtn.on('pointerdown', () => this.onOverlayButton());

    // ---- Game state -----------------------------------------------
    this.gameState = 'menu';
    this.lives = MAX_LIVES;
    this.correctStreak = 0;
    this.currentDistance = SETTINGS.startingDistance;
    this.boostTimer = 0;
    this.heroStumbleTimer = 0;
    this.questionsAnswered = 0;
    this.villainX = 1000;

    // ---- Input --------------------------------------------------------
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keyW = this.input.keyboard.addKey('W');
    this.keyS = this.input.keyboard.addKey('S');

    this.input.keyboard.on('keydown', (e) => {
      if (this.gameState !== 'playing') return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.switchLane(-1);
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.switchLane(1);
    });

    let touchStartX = 0, touchStartY = 0;
    this.input.on('pointerdown', (p) => { touchStartX = p.x; touchStartY = p.y; this.synth.ensureCtx(); });
    this.input.on('pointerup', (p) => {
      if (this.gameState !== 'playing') return;
      const dx = p.x - touchStartX;
      const dy = p.y - touchStartY;
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) {
        this.switchLane(dy > 0 ? 1 : -1);
      }
    });

    //this.showMenu();
    this.playerData = null;
    this.roundScore = 0;
    this.questionPool = Phaser.Utils.Array.Shuffle([...TRIVIA_DB]);
    
    this.playerData = null;
    this.roundScore = 0;
    this.showRegistration();
    
  }

  // ------------------------------------------------------------------
  drawLanes() {
    const g = this.laneGraphics;
    g.clear();
    g.lineStyle(3, 0x00f0ff, 0.2);
    this.laneY.forEach((y) => {
      // dashed line
      const dashLen = 40, gapLen = 30;
      let x = 0;
      while (x < this.W) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(Math.min(x + dashLen, this.W), y);
        g.strokePath();
        x += dashLen + gapLen;
      }
    });
  }

  // ------------------------------------------------------------------
onOverlayButton() {
    this.synth.ensureCtx();
    if (this.gameState === 'menu') {
      this.startRound();
    } else if (this.gameState === 'won' || this.gameState === 'lost') {
      this.showRegistration(); // This forces the form to pop back up!
    }
  }

  showMenu() {
    this.gameState = 'menu';
    this.synth.stopMusic();
    this.clearCrates();
    this.overlayBg.setVisible(true);
    this.overlayTitle.setText('SPIDEY QUIZ SWINGER').setVisible(true);
    this.overlaySub1.setText('Switch lanes to hit correct answer crates and catch the Vulture!').setVisible(true);
    this.overlaySub2.setText('Arrow keys / WASD / Swipe to move.').setVisible(true);
    this.overlayBtnText.setText('START GAME');
    this.overlayBtn.setVisible(true);
    this.overlayBtnText.setVisible(true);
    this.questionText.setText('');
  }

  startRound() {
    this.roundScore = 0;
    if (document.getElementById('leaderboard-ui')) {
      document.getElementById('leaderboard-ui').remove();
    }
    this.gameState = 'playing';
    this.lives = MAX_LIVES;
    this.correctStreak = 0;
    this.streakText.setText(`STREAK: ${this.correctStreak}/5`);
    this.currentDistance = SETTINGS.startingDistance;
    this.boostTimer = 0;
    this.heroStumbleTimer = 0;
    this.questionsAnswered = 0;
    this.currentLane = 1;
    this.hero.y = this.laneY[1];

    this.villainTintColor = 0x32cd32;
    //this.villain.setTint(this.villainTintColor);

    this.overlayBg.setVisible(false);
    this.overlayTitle.setVisible(false);
    this.overlaySub1.setVisible(false);
    this.overlaySub2.setVisible(false);
    this.overlayBtn.setVisible(false);
    this.overlayBtnText.setVisible(false);

    this.synth.startMusic();
    this.clearCrates();
    this.spawnCrateSet();
  }

  endRound(won) {
    this.saveAndShowLeaderboard(this.roundScore);
    this.gameState = won ? 'won' : 'lost';
    this.synth.stopMusic();
    if (won) this.synth.win(); else this.synth.lose();

    this.overlayBg.setVisible(true);
    this.overlayTitle
      .setText(won ? `${this.currentVillainName.toUpperCase()} CAUGHT!` : `${this.currentVillainName.toUpperCase()} ESCAPED!`)
      .setColor(won ? '#39ff14' : '#ff3131')
      .setVisible(true);
    this.overlaySub1
      .setText(won ? `Final Streak: ${this.correctStreak}` : `You missed ${this.currentVillainName}!`)
      .setVisible(true);
    this.overlaySub2
      .setText(`Questions Answered: ${this.questionsAnswered}`)
      .setVisible(true);
    this.overlayBtnText.setText('REPLAY');
    this.overlayBtn.setVisible(true);
    this.overlayBtnText.setVisible(true);
  }

  // ------------------------------------------------------------------
  switchLane(dir) {
    if (this.gameState !== 'playing') return;
    const newLane = this.currentLane + dir;
    if (newLane < 0 || newLane > 2) return;
    this.currentLane = newLane;
    this.synth.laneSwitch();
    this.tweens.add({
      targets: this.hero,
      y: this.laneY[this.currentLane],
      duration: SETTINGS.laneSwitchSpeed * 1000,
      ease: 'Cubic.easeOut',
    });
  }

  // ------------------------------------------------------------------
  clearCrates() {
    this.crateContainers.forEach((c) => c.container.destroy());
    this.crateContainers = [];
  }

  spawnCrateSet() {
    this.clearCrates();
// If the deck is empty, reshuffle a new one!
    if (this.questionPool.length === 0) {
      this.questionPool = Phaser.Utils.Array.Shuffle([...TRIVIA_DB]);
    }
    // Draw the top card from the deck
    const questionData = this.questionPool.pop();
    const answers = questionData.a.map((text, i) => ({ text, isCorrect: i === 0 }));
    Phaser.Utils.Array.Shuffle(answers);

    this.questionText.setText(questionData.q);
    this.layoutQuestionBox();

    for (let lane = 0; lane < 3; lane++) {
      const ans = answers[lane];
      const container = this.add.container(SETTINGS.spawnX, this.laneY[lane]).setDepth(8);

      // measure text to size the crate
      const tmpText = this.add.text(0, 0, ans.text, {
        fontFamily: 'Arial, sans-serif', fontSize: '22px', fontStyle: 'bold', color: '#ffffff',
      });
      const crateW = Math.max(200, tmpText.width + 60);
      tmpText.destroy();

      const img = this.add.image(0, 0, 'crate_tex').setDisplaySize(crateW, 110);
      const txt = this.add.text(0, 0, ans.text, {
        fontFamily: 'Arial, sans-serif', fontSize: '22px', fontStyle: 'bold', color: '#ffffff',
        align: 'center', wordWrap: { width: crateW - 30 },
      }).setOrigin(0.5);

      container.add([img, txt]);

      this.crateContainers.push({
        container, lane, isCorrect: ans.isCorrect, width: crateW, hit: false,
      });
    }
  }

  layoutQuestionBox() {
    const boxW = 1000;
    const boxX = (this.W - boxW) / 2;
    const boxY = 15;
    const boxH = Math.max(80, this.questionText.height + 30);
    this.questionText.setPosition(this.W / 2, boxY + boxH / 2);
    this.questionBoxGfx.clear();
    this.questionBoxGfx.fillStyle(0x000000, 0.7);
    this.questionBoxGfx.lineStyle(3, 0x00f0ff, 1);
    this.questionBoxGfx.fillRect(boxX, boxY, boxW, boxH);
    this.questionBoxGfx.strokeRect(boxX, boxY, boxW, boxH);
  }

  // ------------------------------------------------------------------
  onCrateHit(crate) {
    if (crate.hit) return;
    crate.hit = true;

    if (crate.isCorrect) {
      this.roundScore++;
      this.correctStreak++;
      this.streakText.setText(`STREAK: ${this.correctStreak}/5`);
      this.questionsAnswered++;
      this.currentDistance = Math.max(0, this.currentDistance - SETTINGS.correctDistanceChange);
      this.boostTimer = SETTINGS.boostDuration;
      this.lives = Math.min(MAX_LIVES, this.lives + 1);
      this.flash(0x00ff00);
      this.synth.correct();
      this.playWebZip();

      if (this.correctStreak >= WIN_STREAK) {
        this.currentDistance = 0;
        this.endRound(true);
        return;
      }
} else {
      this.correctStreak = 0;
      this.streakText.setText(`STREAK: ${this.correctStreak}/5`);
      this.questionsAnswered++;
      this.currentDistance = Math.min(SETTINGS.lossThreshold, this.currentDistance + SETTINGS.wrongDistanceChange);
      this.lives--;
      this.heroStumbleTimer = 0.5;
      this.flash(0xff0000);
      this.synth.wrong();
      this.playStumble();

      if (this.lives <= 0) {
        this.endRound(false);
        return;
      }
    }

    this.spawnCrateSet();
  }

  flash(color) {
    this.flashRect.fillColor = color;
    this.flashRect.setAlpha(0.3);
    this.tweens.add({ targets: this.flashRect, alpha: 0, duration: 300, ease: 'Cubic.easeOut' });
  }

  // Correct-answer "web-zip": hero rockets forward with a web-line + speed trail,
  // then returns to its lane position — matches the Astrocade boost animation.
  playWebZip() {
    const zip = SETTINGS.zipIntensity;
    const dur = SETTINGS.boostDuration * 1000;
    const startX = this.hero.x;
    const startY = this.hero.y;

    const line = this.add.line(0, 0, 0, 0, 1, 1, 0xffffff).setLineWidth(2).setDepth(9);
    line.setOrigin(0, 0);

    this.tweens.addCounter({
      from: 0, to: 1, duration: dur,
      onUpdate: (tw) => {
        const p = tw.getValue();
        const zipX = Math.sin(p * Math.PI) * zip;
        this.hero.x = startX + zipX;
        this.hero.y = startY - 20;
        this.hero.rotation = Math.PI / 2;
        //this.hero.scaleY = 0.7;
        this.heroTrail.clear();
        this.heroTrail.lineStyle(2, 0xffffff, 0.6);
        for (let i = 0; i < 5; i++) {
          const sy = this.hero.y + (Math.random() - 0.5) * 80;
          const sx = this.hero.x - 50 - Math.random() * 150;
          const sw = 50 + Math.random() * 100;
          this.heroTrail.beginPath();
          this.heroTrail.moveTo(sx, sy);
          this.heroTrail.lineTo(sx - sw, sy);
          this.heroTrail.strokePath();
        }
        line.setTo(this.hero.x + 40, this.hero.y, this.W + 500, this.hero.y);
      },
      onComplete: () => {
        this.hero.x = startX;
        this.hero.y = startY;
        this.hero.rotation = 0;
        //this.hero.scaleY = 1;
        this.heroTrail.clear();
        line.destroy();
      },
    });
  }

  // Wrong-answer stumble: red shake + brief tint flash.
  playStumble() {
    const origX = this.hero.x;
    this.hero.setTint(0xff5555);
    this.tweens.add({
      targets: this.hero,
      x: { from: origX - 10, to: origX + 10 },
      duration: 60,
      yoyo: true,
      repeat: 6,
      onComplete: () => {
        this.hero.x = origX;
        this.hero.clearTint();
      },
    });
  }

  // ------------------------------------------------------------------
  drawLives() {
    const g = this.livesGfx;
    g.clear();
    const hudRightX = this.W - 60;
    const hudY = 40;
    const spacing = 60;
    for (let i = 0; i < MAX_LIVES; i++) {
      const lx = hudRightX - i * spacing;
      const active = i < this.lives;
      g.fillStyle(active ? 0xe63946 : 0x333344, active ? 1 : 0.6);
      g.fillEllipse(lx, hudY, 20, 24);
      g.fillStyle(active ? 0xffffff : 0x555566, 1);
      g.fillEllipse(lx - 7, hudY, 6, 8);
      g.fillEllipse(lx + 7, hudY, 6, 8);
    }
  }

  drawMeter() {
    const g = this.meterGfx;
    g.clear();
    const meterW = 800, meterH = 20;
    const meterX = (this.W - meterW) / 2;
    const meterY = this.H - 60;

    g.fillStyle(0x000000, 0.5);
    g.lineStyle(2, 0xffffff, 1);
    g.fillRect(meterX, meterY, meterW, meterH);
    g.strokeRect(meterX, meterY, meterW, meterH);

    g.fillStyle(0xff0000, 0.3);
    g.fillRect(meterX, meterY, 100, meterH);
    g.fillStyle(0x00ff00, 0.3);
    g.fillRect(meterX + meterW - 100, meterY, 100, meterH);

    const lossThreshold = SETTINGS.lossThreshold;
    const heroProgress = 1 - this.currentDistance / lossThreshold;
    const heroDotX = meterX + heroProgress * meterW;

    g.fillStyle(this.villainTintColor, 1);
    g.fillCircle(meterX + meterW - 10, meterY + meterH / 2, 12);
    g.fillStyle(0xff0000, 1);
    g.fillCircle(heroDotX, meterY + meterH / 2, 12);

    this.escapeLabel.setPosition(meterX + 50, meterY - 15);
    this.catchLabel.setPosition(meterX + meterW - 50, meterY - 15);
    this.villainNameLabel.setPosition(meterX + meterW / 2, meterY - 15)
      .setText(this.currentVillainName.toUpperCase())
      .setColor(Phaser.Display.Color.IntegerToColor(this.villainTintColor).rgba);
  }
showRegistration() {
    this.gameState = 'registration';
    this.overlayBg.setVisible(true); 
    
    // Disable Phaser's keyboard manager completely while registering
    if (this.input && this.input.keyboard) {
      this.input.keyboard.enabled = false;
    }
    
    if (document.getElementById('reg-form')) {
      document.getElementById('reg-form').style.display = 'flex';
      return;
    }

    const formDiv = document.createElement('div');
    formDiv.id = 'reg-form';
    formDiv.style.position = 'absolute';
    formDiv.style.top = '50%';
    formDiv.style.left = '50%';
    formDiv.style.transform = 'translate(-50%, -50%)';
    formDiv.style.backgroundColor = 'rgba(15, 15, 30, 0.95)';
    formDiv.style.padding = '30px';
    formDiv.style.borderRadius = '12px';
    formDiv.style.border = '3px solid #00f0ff';
    formDiv.style.display = 'flex';
    formDiv.style.flexDirection = 'column';
    formDiv.style.gap = '15px';
    formDiv.style.zIndex = '1000';
    formDiv.style.width = '350px';

    formDiv.innerHTML = `
      <h2 style="margin: 0; color: #00f0ff; text-align: center; font-family: Arial Black, sans-serif;">PLAYER REGISTRATION</h2>
      <input type="text" id="p-name" placeholder="Name (Required)" required style="padding: 12px; font-size: 16px; font-family: Arial; border-radius: 6px; border: none; color: black; background-color: white;">
      <input type="tel" id="p-phone" placeholder="Phone No. (Optional)" maxlength="10" style="padding: 12px; font-size: 16px; font-family: Arial; border-radius: 6px; border: none; color: black; background-color: white;">
      <div style="display: flex; gap: 10px; margin-top: 5px;">
        <button id="p-skip" style="flex: 1; padding: 14px; font-size: 16px; background: #555566; color: #ffffff; border: none; font-weight: bold; cursor: pointer; border-radius: 6px; font-family: Arial Black, sans-serif;">SKIP</button>
        <button id="p-submit" style="flex: 2; padding: 14px; font-size: 16px; background: #00f0ff; color: #0f0f1e; border: none; font-weight: bold; cursor: pointer; border-radius: 6px; font-family: Arial Black, sans-serif;">ENTER</button>
      </div>
    `;

    document.body.appendChild(formDiv);

    // Logic for the SKIP button
    document.getElementById('p-skip').addEventListener('click', () => {
      if (this.input && this.input.keyboard) {
        this.input.keyboard.enabled = true;
      }
      this.playerData = null; // No data saved for this player
      formDiv.style.display = 'none';
      this.showMenu(); 
    });

    // Logic for the ENTER button
    document.getElementById('p-submit').addEventListener('click', () => {
      const name = document.getElementById('p-name').value.trim();
      const phone = document.getElementById('p-phone').value.replace(/\D/g, '');

      if (!name) {
        alert('Please enter your name!');
        return;
      }
      
      // Only check the 10-digit rule if they actually typed something in the phone box
      if (phone.length > 0 && phone.length !== 10) {
        alert('Please enter a valid 10-digit phone number, or leave it blank!');
        return;
      }

      if (this.input && this.input.keyboard) {
        this.input.keyboard.enabled = true;
      }

      this.playerData = { name, phone };
      formDiv.style.display = 'none';
      this.showMenu(); 
    });
  }

// Leaderboard management: save to localStorage and display top scores.
  saveAndShowLeaderboard(score) {
    let leaderboard = JSON.parse(localStorage.getItem('spidey_leaderboard')) || {};
    
    // Only save data if the player registered
    if (this.playerData) {
      // Use phone as primary key if available; otherwise use their name
      let pk = this.playerData.phone || this.playerData.name; 
      
      if (!leaderboard[pk]) {
        leaderboard[pk] = { name: this.playerData.name, topScore: score };
      } else {
        leaderboard[pk].name = this.playerData.name;
        if (score > leaderboard[pk].topScore) {
          leaderboard[pk].topScore = score; 
        }
      }
      localStorage.setItem('spidey_leaderboard', JSON.stringify(leaderboard));
    }

    if (document.getElementById('leaderboard-ui')) {
      document.getElementById('leaderboard-ui').remove();
    }

    const sortedData = Object.values(leaderboard).sort((a, b) => b.topScore - a.topScore);

    const lbDiv = document.createElement('div');
    lbDiv.id = 'leaderboard-ui';
    lbDiv.style.position = 'absolute';
    lbDiv.style.top = '20px';
    lbDiv.style.right = '20px';
    lbDiv.style.backgroundColor = 'rgba(15, 15, 30, 0.95)';
    lbDiv.style.border = '2px solid #00f0ff';
    lbDiv.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.2)';
    lbDiv.style.padding = '20px';
    lbDiv.style.fontFamily = 'Arial, sans-serif';
    lbDiv.style.zIndex = '1000';
    lbDiv.style.width = '380px';
    lbDiv.style.borderRadius = '12px';

    let html = `
      <h3 style="margin: 0 0 15px 0; color: #00f0ff; font-family: Arial Black, sans-serif; text-align: center; letter-spacing: 1px;">TOP CHASERS</h3>
      <table style="width: 100%; text-align: left; border-collapse: collapse; color: white;">
        <thead>
          <tr style="border-bottom: 2px solid #00f0ff;">
            <th style="padding: 10px 5px; color: #fff;">Rank</th>
            <th style="padding: 10px 5px; color: #fff;">Player</th>
            <th style="padding: 10px 5px; text-align: right; color: #fff;">Score</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    sortedData.slice(0, 5).forEach((player, index) => {
      html += `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
          <td style="padding: 15px 5px; font-weight: bold; color: #aaa; vertical-align: middle;">#${index + 1}</td>
          <td style="padding: 15px 5px; vertical-align: middle;">
            <div style="font-weight: bold; color: #ffffff; font-size: 16px;">${player.name}</div>
          </td>
          <td style="padding: 15px 5px; text-align: right; font-weight: bold; color: #32cd32; font-size: 20px; vertical-align: middle;">${player.topScore}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
      <div style="text-align: center; margin-top: 20px;">
        <button id="export-btn" style="padding: 10px 20px; background: #32cd32; color: #0f0f1e; border: none; font-weight: bold; cursor: pointer; border-radius: 6px; font-family: Arial Black, sans-serif;">
          EXPORT TO EXCEL (JSON)
        </button>
      </div>
    `;
    
    lbDiv.innerHTML = html;
    document.body.appendChild(lbDiv);

    setTimeout(() => {
      document.getElementById('export-btn').addEventListener('click', () => {
        this.downloadLeaderboard();
      });
    }, 100);
  }

  downloadLeaderboard() {
    // 1. Get the data from LocalStorage
    const data = localStorage.getItem('spidey_leaderboard');
    if (!data) {
      alert("No leaderboard data to export yet!");
      return;
    }

    // 2. Create a Blob (a file-like object) from the JSON string
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    // 3. Create a temporary hidden link to trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leaderboard_info.json';
    
    // 4. Trigger the download and clean up
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  // ------------------------------------------------------------------
  update(time, delta) {
    const dt = Math.min(delta / 1000, 0.11);

    if (this.gameState === 'playing') {
      if (this.boostTimer > 0) this.boostTimer -= dt;
      if (this.heroStumbleTimer > 0) this.heroStumbleTimer -= dt;

      // scroll background
      const progressFactor = this.correctStreak / WIN_STREAK;
      const speedMultiplier = 0.8 + progressFactor * 0.8;
      const boostFactor = this.boostTimer > 0 ? SETTINGS.boostMultiplier : 1.0;
      const scrollSpeed = SETTINGS.scrollSpeed * speedMultiplier * boostFactor;
      this.bgFar.tilePositionX += scrollSpeed * 0.2 * dt * 5;
      this.bgMid.tilePositionX += scrollSpeed * 0.5 * dt * 5;
      this.bgNear.tilePositionX += scrollSpeed * dt * 5;

      // move crates
      const crateSpeed = SETTINGS.crateSpeed * speedMultiplier * boostFactor;
      const heroWidth = 60;
      for (const crate of this.crateContainers) {
        crate.container.x -= crateSpeed * dt;
        if (!crate.hit && crate.lane === this.currentLane) {
          const dist = Math.abs(crate.container.x - this.heroX);
          if (dist < (heroWidth + crate.width) / 2) {
            this.onCrateHit(crate);
            break;
          }
        }
      }
    }

    this.drawLives();
    this.drawMeter();

    requestAnimationFrame; // no-op reference kept for clarity; Phaser drives the loop
  }
}

// ----------------------------------------------------------------------------
// GAME CONFIG
// ----------------------------------------------------------------------------
const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  backgroundColor: '#0f0f1e',
  parent: document.body,
  physics: {
    default: 'arcade',
    arcade: { debug: false },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [MainScene],
};

new Phaser.Game(config);

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const bubble = $('bubble');
const chatPanel = $('chatPanel');
const chatLog = $('chatLog');
const operator = $('operator');
const replies = [
  '收到，区域安全。', '正在检查装备……一切正常。',
  '保持警惕，指挥官。', '收到指令，待命中。',
  '别忘了休息，指挥官。', 'SAS 小队随时准备行动。'
];
let bubbleTimer;

function say(message) {
  bubble.textContent = message;
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => { bubble.textContent = '区域安全。等待指令。'; }, 4200);
}
function addMessage(message, who) {
  const p = document.createElement('p');
  p.className = 'message ' + who;
  p.textContent = message;
  chatLog.appendChild(p);
  chatLog.scrollTop = chatLog.scrollHeight;
}
function interact() {
  operator.classList.remove('active');
  void operator.offsetWidth;
  operator.classList.add('active');
  say(replies[Math.floor(Math.random() * replies.length)]);
}
stage.addEventListener('click', (event) => {
  if (!event.target.closest('button, input')) interact();
});
$('danceBtn').addEventListener('click', interact);
$('chatToggle').addEventListener('click', () => chatPanel.classList.toggle('open'));
$('chatForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $('chatInput');
  const value = input.value.trim();
  if (!value) return;
  addMessage(value, 'user');
  input.value = '';
  const reply = /你好|嗨|hello/i.test(value) ? '指挥官你好，SAS 小队已就位。'
    : /休息|累|困/i.test(value) ? '收到。建议短暂休整，保持状态。'
    : /状态|装备|检查/i.test(value) ? '装备检查完成，所有系统运行正常。'
    : replies[Math.floor(Math.random() * replies.length)];
  setTimeout(() => addMessage(reply, 'bot'), 300);
  say(reply);
});

$('settingsBtn').addEventListener('click', () => $('settings').classList.add('open'));
$('closeSettings').addEventListener('click', () => $('settings').classList.remove('open'));
$('doneSettings').addEventListener('click', () => $('settings').classList.remove('open'));
$('hideBtn').addEventListener('click', () => window.tuNiang.hide());
$('quitBtn').addEventListener('click', () => window.tuNiang.quit());

const opacitySettings = [
  { id: 'characterOpacity', output: 'characterOpacityValue', css: '--character-opacity', target: document.documentElement, initial: 100 },
  { id: 'chatOpacity', output: 'chatOpacityValue', css: '--chat-opacity', target: document.documentElement, initial: 94 },
  { id: 'settingsOpacity', output: 'settingsOpacityValue', css: '--settings-opacity', target: document.documentElement, initial: 98 },
  { id: 'windowOpacity', output: 'windowOpacityValue', css: '--window-opacity', target: document.documentElement, initial: 12 }
];
for (const setting of opacitySettings) {
  const input = $(setting.id);
  const saved = Number(localStorage.getItem(setting.id));
  const value = Number.isFinite(saved) && localStorage.getItem(setting.id) !== null
    ? Math.min(100, Math.max(Number(input.min), saved)) : setting.initial;
  input.value = value;
  setting.target.style.setProperty(setting.css, String(value / 100));
  $(setting.output).textContent = value + '%';
  input.addEventListener('input', () => {
    const next = Number(input.value);
    setting.target.style.setProperty(setting.css, String(next / 100));
    $(setting.output).textContent = next + '%';
    localStorage.setItem(setting.id, String(next));
  });
}

window.tuNiang.getStartup().then(value => $('startupToggle').checked = value).catch(() => {});
$('startupToggle').addEventListener('change', async (event) => {
  const actual = await window.tuNiang.setStartup(event.target.checked);
  event.target.checked = actual;
  say(actual ? '已启用开机启动。' : '已关闭开机启动。');
});
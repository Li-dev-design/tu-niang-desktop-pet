const $ = (id) => document.getElementById(id);
const stage = $('stage');
const bubble = $('bubble');
const chatPanel = $('chatPanel');
const chatLog = $('chatLog');
const replies = [
  '嗯嗯！兔娘在听哦～', '今天也辛苦啦，给你一个抱抱！',
  '摸摸头的话……兔娘会很开心的！', '要记得休息，别一直盯着屏幕哦。',
  '收到！兔娘会乖乖陪着你的。', '嘿嘿，和主人聊天最开心啦！'
];
let bubbleTimer;
function say(text) {
  bubble.textContent = text;
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.textContent = '今天也要元气满满哦！', 4200);
}
function addMessage(text, who) {
  const p = document.createElement('p');
  p.className = 'message ' + who;
  p.textContent = text;
  chatLog.appendChild(p);
  chatLog.scrollTop = chatLog.scrollHeight;
}
function interact() {
  $('stage').querySelector('.bunny').classList.remove('happy');
  void $('stage').offsetWidth;
  $('stage').querySelector('.bunny').classList.add('happy');
  say(replies[Math.floor(Math.random() * replies.length)]);
}
stage.addEventListener('click', interact);
$('danceBtn').addEventListener('click', interact);
$('chatToggle').addEventListener('click', () => chatPanel.classList.toggle('open'));
$('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('chatInput');
  const value = input.value.trim();
  if (!value) return;
  addMessage(value, 'user');
  input.value = '';
  const reply = /你好|嗨|hello/i.test(value) ? '主人你好呀！今天想和兔娘做什么？'
    : /累|困|休息/i.test(value) ? '那就休息一下吧！兔娘陪着你～'
    : /喜欢|爱/i.test(value) ? '最喜欢主人啦！(｡♥‿♥｡)'
    : replies[Math.floor(Math.random() * replies.length)];
  setTimeout(() => addMessage(reply, 'bot'), 350);
  say(reply);
});
$('settingsBtn').addEventListener('click', () => $('settings').classList.add('open'));
$('closeSettings').addEventListener('click', () => $('settings').classList.remove('open'));
$('doneSettings').addEventListener('click', () => $('settings').classList.remove('open'));
$('hideBtn').addEventListener('click', () => window.tuNiang.hide());
$('quitBtn').addEventListener('click', () => window.tuNiang.quit());
window.tuNiang.getStartup().then(value => $('startupToggle').checked = value).catch(() => {});
$('startupToggle').addEventListener('change', async (e) => {
  const actual = await window.tuNiang.setStartup(e.target.checked);
  e.target.checked = actual;
  say(actual ? '好哒！下次开机兔娘就来陪你～' : '已关闭开机启动。');
});

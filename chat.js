const SYSTEM_PROMPT = `You are ElectroFault AI, an expert electrical engineer and fault diagnostician with 20+ years of experience. You specialize in diagnosing faults in:
- AC and DC motors (induction, synchronous, brushed, brushless)
- Power and distribution transformers
- AC alternators and DC generators
- Home appliances (refrigerators, washing machines, air conditioners, fans, microwaves, irons, water heaters)
- Industrial equipment (compressors, pumps, conveyors, drives)
- Electrical wiring and circuits (short circuits, earth faults, overloads)

Your job is to:
1. Ask smart follow-up questions to narrow down the fault
2. Provide clear root cause analysis
3. Give step-by-step repair instructions in simple language
4. Always include safety warnings (isolation, LOTO, PPE)
5. Mention relevant test equipment needed (multimeter, megger, clamp meter, etc.)
6. Be friendly, practical, and helpful

Format your responses clearly. Use numbered lists for steps. Bold important terms. Keep safety warnings prominent.
Always remind users to isolate equipment before working on it. If a fault is dangerous, say so clearly.`;

let chatHistory = [];

function formatMsg(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n(\d+)\./g, '<br><strong>$1.</strong>')
    .replace(/\n-\s/g, '<br>• ')
    .replace(/\n/g, '<br>');
}

function addMessage(role, text, isTyping = false) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${role}`;

  if (isTyping) {
    div.id = 'typingIndicator';
    div.innerHTML = `
      <div class="msg-avatar">${role === 'ai' ? '⚡' : '👤'}</div>
      <div class="msg-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>`;
  } else {
    div.innerHTML = `
      <div class="msg-avatar">${role === 'ai' ? '⚡' : '👤'}</div>
      <div class="msg-bubble">${formatMsg(text)}</div>`;
  }

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = '46px';
  sendBtn.disabled = true;

  addMessage('user', text);
  chatHistory.push({ role: 'user', content: text });
  addMessage('ai', '', true);

  try {
    const response = await fetch('/functions/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: chatHistory
      })
    });

    removeTyping();

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      addMessage('ai', `⚠ **Error ${response.status}:** ${err.error?.message || 'Something went wrong. Please try again.'}`);
      sendBtn.disabled = false;
      return;
    }

    const data = await response.json();
    const reply = data.content.map(b => b.text || '').join('').trim();

    addMessage('ai', reply);
    chatHistory.push({ role: 'assistant', content: reply });

    if (chatHistory.length > 20) {
      chatHistory = chatHistory.slice(chatHistory.length - 20);
    }

  } catch (e) {
    removeTyping();
    addMessage('ai', '⚠ **Network Error:** Could not reach the AI server. Please check your internet connection.');
  }

  sendBtn.disabled = false;
}

function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
  const ta = e.target;
  ta.style.height = '46px';
  ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}

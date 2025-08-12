document.addEventListener('DOMContentLoaded', () => {
  // Carrega o número salvo do localStorage, se existir
  document.getElementById('phone').value = localStorage.getItem('phoneNumber') || '';

  // Theme toggle functionality
  const toggleButton = document.getElementById('theme-toggle');
  const body = document.body;
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');

  // Load saved theme from localStorage
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }

  toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
      localStorage.setItem('theme', 'dark');
    } else {
      sunIcon.classList.remove('hidden');
      moonIcon.classList.add('hidden');
      localStorage.setItem('theme', 'light');
    }
  });

  // Emoji picker functionality
  const emojiButtons = document.querySelectorAll('.emoji-btn');
  const pickerContainer = document.getElementById('emoji-picker-container');
  let activeInput = null;
  let picker = null;

  // Verifica se emoji-mart está definido
  if (typeof window.EmojiMart === 'undefined') {
    console.error('EmojiMart não está definido. Verifique se o script da biblioteca foi carregado corretamente.');
    return;
  }

  emojiButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const inputId = button.getAttribute('data-input');
      activeInput = document.getElementById(inputId);
      const rect = activeInput.getBoundingClientRect();

      // Create or reuse the emoji picker
      if (!picker) {
        picker = new window.EmojiMart.Picker({
          onEmojiSelect: (emoji) => {
            if (activeInput) {
              const startPos = activeInput.selectionStart;
              const endPos = activeInput.selectionEnd;
              const value = activeInput.value;
              activeInput.value = value.substring(0, startPos) + emoji.native + value.substring(endPos);
              activeInput.focus();
              activeInput.selectionStart = startPos + emoji.native.length;
              activeInput.selectionEnd = startPos + emoji.native.length;
              pickerContainer.classList.add('hidden');
            }
          },
          theme: body.classList.contains('dark-mode') ? 'dark' : 'light',
          skinTonePosition: 'preview',
          previewPosition: 'bottom',
          set: 'native'
        });
        pickerContainer.appendChild(picker);
      }

      // Toggle the picker
      if (!pickerContainer.classList.contains('hidden')) {
        pickerContainer.classList.add('hidden');
      } else {
        pickerContainer.classList.remove('hidden');
        pickerContainer.style.width = `${rect.width}px`;
        pickerContainer.style.top = `${rect.bottom + window.scrollY + 5}px`;
        pickerContainer.style.left = `${rect.left + window.scrollX}px`;
      }
    });
  });

  // Close picker when clicking outside
  document.addEventListener('click', (e) => {
    if (!pickerContainer.classList.contains('hidden') && 
        !pickerContainer.contains(e.target) && 
        !Array.from(emojiButtons).some(btn => btn.contains(e.target))) {
      pickerContainer.classList.add('hidden');
    }
  });

  // Update picker theme when toggling dark mode
  toggleButton.addEventListener('click', () => {
    if (picker) {
      picker.setAttribute('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    }
  });
});

function generateLink() {
  const phone = document.getElementById('phone').value.replace(/\D/g, '');
  const product = document.getElementById('product').value.trim();
  const reference = document.getElementById('reference').value.trim();
  const price = document.getElementById('price').value.trim();
  const quantity = document.getElementById('quantity').value.trim();
  const resultDiv = document.getElementById('result');
  const linkInput = document.getElementById('link');
  const emojiTextInput = document.getElementById('emoji-text');

  if (!phone || !product || !reference || !price || !quantity) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  localStorage.setItem('phoneNumber', phone);

  // Função para remover emojis do texto
  function removeEmojis(text) {
    return text.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
  }

  // Texto com emojis para exibição
  const messageWithEmojis = `${product}\nRef: ${reference}\nPor: ${price}\nPacote com ${quantity} Unidades!`;
  emojiTextInput.value = messageWithEmojis;

  // Texto sem emojis para o link
  const messageWithoutEmojis = `${removeEmojis(product)}\nRef: ${removeEmojis(reference)}\nPor: ${removeEmojis(price)}\nPacote com ${removeEmojis(quantity)} Unidades!`;
  const encodedMessage = encodeURIComponent(messageWithoutEmojis);
  const whatsappLink = `https://wa.me/${phone}?text=${encodedMessage}`;

  linkInput.value = whatsappLink;
  resultDiv.classList.remove('hidden');
}

function copyLink() {
  const linkInput = document.getElementById('link');
  linkInput.select();
  document.execCommand('copy');
  alert('Link copiado para a área de transferência!');
}

function copyEmojiText() {
  const emojiTextInput = document.getElementById('emoji-text');
  emojiTextInput.select();
  document.execCommand('copy');
  alert('Texto com emojis copiado para a área de transferência!');
}
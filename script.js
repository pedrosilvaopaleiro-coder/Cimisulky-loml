// Translations updated with game texts
const translations = {
    pt: { title: "Nosso Tempo Juntos", next_event: "Próximo Compromisso", years: "anos", months: "meses", days: "dias", play_game: "JOGAR", game_title: "Jogo dos apelidos", game_hint_start: "Clique em JOGAR para começar.", placeholder_nickname: "Digite o apelido", confirm: "Confirmar", score_label: "Pontuação", owner_me: "Apelido: seu", owner_her: "Apelido: dela", correct_msg: "Acertou! Que fofo 😊", wrong_msg: "Não foi dessa vez.", click_play: "Clique em JOGAR para começar.", wrong_reveal: "A resposta era", hint_prefix: "Dica:", my_next_title: "Meu próximo compromisso", her_next_title: "Próximo compromisso dela", no_upcoming: "Nenhum compromisso próximo", started: "Já começou", vacation: "Férias", day_short: "d", hour_short: "h", minute_short: "m", second_short: "s"},
    en: { title: "Our Time Together", next_event: "Next Appointment", years: "years", months: "months", days: "days", play_game: "PLAY", game_title: "Nickname Game", game_hint_start: "Click PLAY to start.", placeholder_nickname: "Type the nickname", confirm: "Confirm", score_label: "Score", owner_me: "Owner: you", owner_her: "Owner: her", correct_msg: "Correct! So cute 😊", wrong_msg: "Not this time.", click_play: "Click PLAY to start.", wrong_reveal: "The answer was", hint_prefix: "Hint:", my_next_title: "My next commitment", her_next_title: "Her next commitment", no_upcoming: "No upcoming commitment", started: "Already started", vacation: "Vacation", day_short: "d", hour_short: "h", minute_short: "m", second_short: "s"},
    vi: { title: "Thời gian bên nhau", next_event: "Cuộc hẹn tiếp theo", years: "năm", months: "tháng", days: "ngày", play_game: "CHƠI", game_title: "Trò chơi biệt danh", game_hint_start: "Nhấn CHƠI để bắt đầu.", placeholder_nickname: "Nhập biệt danh", confirm: "Xác nhận", score_label: "Điểm", owner_me: "Biệt danh: bạn", owner_her: "Biệt danh: cô ấy", correct_msg: "Đúng rồi! Dễ thương 😊", wrong_msg: "Chưa đúng.", click_play: "Nhấn CHƠI để bắt đầu.", wrong_reveal: "Câu trả lời là", hint_prefix: "Gợi ý:", my_next_title: "Lịch trình tiếp theo của tôi", her_next_title: "Lịch trình tiếp theo của cô ấy", no_upcoming: "Không có lịch trình sắp tới", started: "Đã bắt đầu", vacation: "Kỳ nghỉ", day_short: "n", hour_short: "g", minute_short: "p", second_short: "s"}
};

let currentLang = 'pt';
const dataInicio = new Date('2026-03-21T13:04:00'); // Ajuste conforme a data real
const VIETNAM_TIME_ZONE = 'Asia/Ho_Chi_Minh';
const VIETNAM_OFFSET_HOURS = 7;

function createVietnamDate(year, month, day, hour, minute = 0, second = 0) {
    return new Date(Date.UTC(year, month, day, hour - VIETNAM_OFFSET_HOURS, minute, second));
}

// Agenda da Nhym (Seg=1, Ter=2, Qua=3, Qui=4, Sex=5)
const agendaNhym = [
    { dia: 1, hora: "17:00", nome: "Toán B" },
    { dia: 2, hora: "17:30", nome: "T.Trung" },
    { dia: 3, hora: "17:00", nome: "Toán B" },
    { dia: 3, hora: "19:30", nome: "Văn" },
    { dia: 4, hora: "17:30", nome: "T.Trung" },
    { dia: 5, hora: "17:30", nome: "T.Trung" },
    { dia: 5, hora: "19:30", nome: "Văn" }
];

// Nicknames bank (owner: 'me' or 'her') with basic hints
const nicknamesBank = [
    // Yours
    { nome: 'Peter', dicaPt: 'Nome internacional', dicaEn: 'International name', dicaVi: 'Tên quốc tế', owner: 'me' },
    { nome: 'Kiên', dicaPt: 'Nome vietnamita', dicaEn: 'Vietnamese name', dicaVi: 'Tên tiếng Việt', owner: 'me' },
    { nome: 'Pedro', dicaPt: 'Nome brasileiro', dicaEn: 'Brazilian name', dicaVi: 'Tên tiếng Brazil', owner: 'me' },
    { nome: "Ari Cruz's Son", dicaPt: 'Relacionamento com o seu pai', dicaEn: 'Related to your father', dicaVi: 'Liên quan tới cha bạn', owner: 'me' },
    { nome: 'Quadradão', dicaPt: 'Apelido de infância', dicaEn: 'Childhood nickname', dicaVi: 'Biệt danh thời thơ ấu', owner: 'me' },
    { nome: 'Tomato', dicaPt: 'Para quando fica envergonhado', dicaEn: 'When you get shy', dicaVi: 'Khi bạn xấu hổ', owner: 'me' },
    { nome: 'Dino Tamer', dicaPt: 'Seu primeiro apelido', dicaEn: 'Your first nickname', dicaVi: 'Biệt danh đầu tiên của bạn', owner: 'me' },
    { nome: "Ciara's Son", dicaPt: 'Quando sua namorada é sua mommy', dicaEn: 'When your girlfriend is your mommy', dicaVi: 'Khi bạn gái là mẹ của bạn', owner: 'me' },
    { nome: 'Kitty', dicaPt: 'Quando está sendo travesso', dicaEn: 'When you are being mischievous', dicaVi: 'Khi bạn đang nghịch ngợm', owner: 'me' },
    { nome: 'Loch Ness Monster', dicaPt: 'Apelido íntimo', dicaEn: 'Intimate nickname', dicaVi: 'Biệt danh riêng tư', owner: 'me' },
    { nome: "Cauã's Gf", dicaPt: 'Relação com seu melhor amigo', dicaEn: 'Related to your best friend', dicaVi: 'Liên quan tới người bạn thân nhất', owner: 'me' },
    { nome: 'Imagine Guy', dicaPt: 'Relaciona-se ao imaginar coisas', dicaEn: 'Related to imagining suspicious things', dicaVi: 'Liên quan tới việc tưởng tượng điều gì đó', owner: 'me' },
    { nome: "Dada Of Ciara's Children", dicaPt: 'Brincadeira familiar', dicaEn: 'Family joke', dicaVi: 'Nói đùa trong gia đình', owner: 'me' },
    { nome: 'Bidru', dicaPt: 'Nome em árabe', dicaEn: 'Arabic name', dicaVi: 'Tên tiếng Ả Rập', owner: 'me' },
    { nome: 'Husband', dicaPt: 'Quando é o daddy', dicaEn: 'When you are the daddy', dicaVi: 'Khi bạn là người làm cha', owner: 'me' },
    // Hers
    { nome: 'Ciara', dicaPt: 'Nome internacional', dicaEn: 'International name', dicaVi: 'Tên quốc tế', owner: 'her' },
    { nome: 'Trang', dicaPt: 'Nome vietnamita', dicaEn: 'Vietnamese name', dicaVi: 'Tên tiếng Việt', owner: 'her' },
    { nome: 'Ciaralho', dicaPt: 'Versão brasileira', dicaEn: 'Brazilian version', dicaVi: 'Phiên bản tiếng Brazil', owner: 'her' },
    { nome: "Hapiness' Daughter", dicaPt: 'Relação familiar', dicaEn: 'Family relation', dicaVi: 'Mối quan hệ gia đình', owner: 'her' },
    { nome: 'Nhym', dicaPt: 'Apelido de infância', dicaEn: 'Childhood nickname', dicaVi: 'Biệt danh thời thơ ấu', owner: 'her' },
    { nome: 'Baby', dicaPt: 'Apelido carinhoso', dicaEn: 'Sweet nickname', dicaVi: 'Biệt danh ngọt ngào', owner: 'her' },
    { nome: 'Dino', dicaPt: 'Primeiro apelido', dicaEn: 'First nickname', dicaVi: 'Biệt danh đầu tiên', owner: 'her' },
    { nome: 'Cimimi', dicaPt: 'Quando está reclamando muito', dicaEn: 'When she is whining a lot', dicaVi: 'Khi cô ấy kêu ca rất nhiều', owner: 'her' },
    { nome: 'Cimisulky', dicaPt: 'Quase brava', dicaEn: 'Almost mad', dicaVi: 'Gần như giận rồi', owner: 'her' },
    { nome: 'Complete White Paper', dicaPt: 'Relaciona-se a coisas suspeitas', dicaEn: 'Related to suspicious things', dicaVi: 'Liên quan tới điều đáng ngờ', owner: 'her' },
    { nome: "Vthao's Gf", dicaPt: 'Melhor amiga dela', dicaEn: 'Her best friend', dicaVi: 'Người bạn thân nhất của cô ấy', owner: 'her' },
    { nome: 'Cinion', dicaPt: 'Filme favorito dela', dicaEn: 'Her favorite movie', dicaVi: 'Bộ phim yêu thích của cô ấy', owner: 'her' }
];

let nicknameAtual = null;
let score = 0;

function calcularTempo() {
    const agora = new Date();
    let anos = agora.getFullYear() - dataInicio.getFullYear();
    let meses = agora.getMonth() - dataInicio.getMonth();
    let dias = agora.getDate() - dataInicio.getDate();

    if (dias < 0) {
        meses--;
        const ultimoDiaMesAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
        dias += ultimoDiaMesAnterior;
    }
    if (meses < 0) {
        anos--;
        meses += 12;
    }
    return { anos, meses, dias, horas: agora.getHours(), minutos: agora.getMinutes(), segundos: agora.getSeconds() };
}

function pickRandomNickname() {
    const idx = Math.floor(Math.random() * nicknamesBank.length);
    return nicknamesBank[idx];
}

function getNicknameHint(nickname) {
    if (currentLang === 'en') return nickname.dicaEn || nickname.dicaPt || '';
    if (currentLang === 'vi') return nickname.dicaVi || nickname.dicaPt || '';
    return nickname.dicaPt || nickname.dica || '';
}

function iniciarJogoApelidos() {
    nicknameAtual = pickRandomNickname();
    document.getElementById('nicknameGuess').value = '';
    document.getElementById('gameHint').innerText = `${translations[currentLang].hint_prefix || 'Dica:'} ${getNicknameHint(nicknameAtual)}`;
    document.getElementById('gameStatus').innerText = '';
    document.getElementById('gameOwner').innerText = nicknameAtual.owner === 'me' ? translations[currentLang].owner_me : translations[currentLang].owner_her;
    document.getElementById('nicknameGuess').focus();
}

function conferirResposta() {
    const input = document.getElementById('nicknameGuess');
    const status = document.getElementById('gameStatus');

    if (!nicknameAtual) {
        status.innerText = translations[currentLang].click_play || 'Clique em JOGAR para começar.';
        return;
    }

    if (!input.value.trim()) {
        status.innerText = translations[currentLang].placeholder_nickname || 'Escreva um apelido primeiro.';
        return;
    }

    if (input.value.trim().toLowerCase() === nicknameAtual.nome.toLowerCase()) {
        score += 1;
        document.getElementById('scoreValue').innerText = score;
        status.innerText = translations[currentLang].correct_msg || 'Acertou!';
        document.getElementById('gameHint').innerText = translations[currentLang].click_play || 'Clique em JOGAR para começar.';
        nicknameAtual = null;
        document.getElementById('gameOwner').innerText = '';
    } else {
        status.innerText = (translations[currentLang].wrong_msg || 'Não foi dessa vez.') + ` ${translations[currentLang].wrong_reveal || 'A resposta era'} ${nicknameAtual.nome}.`;
    }
}

function getNextEventForSide(side) {
    const agora = new Date();
    const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());

    for (let offset = 0; offset <= 14; offset++) {
        const data = new Date(hoje);
        data.setDate(hoje.getDate() + offset);
        const dia = data.getDay();

        if (side === 'her') {
            const eventosDoDia = agendaNhym.filter(item => item.dia === dia);
            for (const item of eventosDoDia) {
                const [h, m] = item.hora.split(':').map(Number);
                const dataEvento = createVietnamDate(data.getFullYear(), data.getMonth(), data.getDate(), h, m);

                if (dataEvento > agora || offset > 0) {
                    return {
                        nome: `Nhym: ${item.nome}`,
                        data: dataEvento
                    };
                }
            }
        } else {
            const dataLimite = new Date('2026-08-03T00:00:00');
            if (agora < dataLimite && data < dataLimite) {
                return {
                    nome: translations[currentLang].vacation || 'Férias',
                    data: dataLimite
                };
            }

            if (data >= new Date('2026-08-01') && dia >= 1 && dia <= 5) {
                const dataEvento = createVietnamDate(data.getFullYear(), data.getMonth(), data.getDate(), 7, 10);
                if (dataEvento > agora || offset > 0) {
                    return {
                        nome: 'Sua Aula',
                        data: dataEvento
                    };
                }
            }
        }
    }

    return null;
}

function formatCountdown(ms) {
    const texts = translations[currentLang];
    const tempoRestante = Math.max(0, ms);
    if (tempoRestante === 0) return texts.started;

    const dias = Math.floor(tempoRestante / (1000 * 60 * 60 * 24));
    const horas = Math.floor((tempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((tempoRestante % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((tempoRestante % (1000 * 60)) / 1000);

    const partes = [];
    if (dias > 0) partes.push(`${dias}${texts.day_short}`);
    if (horas > 0) partes.push(`${horas}${texts.hour_short}`);
    if (minutos > 0) partes.push(`${minutos}${texts.minute_short}`);
    if (segundos > 0 || partes.length === 0) partes.push(`${segundos}${texts.second_short}`);
    return partes.join(' ');
}

function atualizarContadores() {
    const agora = new Date();
    const texts = translations[currentLang];
    const locale = currentLang === 'en' ? 'en-US' : currentLang === 'vi' ? 'vi-VN' : 'pt-BR';

    const meuEvento = getNextEventForSide('me');
    const delaEvento = getNextEventForSide('her');

    const formatTime = (date) => new Intl.DateTimeFormat(locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: VIETNAM_TIME_ZONE
    }).format(date);

    document.getElementById('myNextEvent').innerText = meuEvento ? meuEvento.nome : texts.no_upcoming;
    document.getElementById('myCountdown').innerText = meuEvento ? formatCountdown(meuEvento.data - agora) : '—';

    document.getElementById('herNextEvent').innerText = delaEvento ? `${delaEvento.nome} • ${formatTime(delaEvento.data)}` : texts.no_upcoming;
    document.getElementById('herCountdown').innerText = delaEvento ? formatCountdown(delaEvento.data - agora) : '—';
}

function atualizarDisplay() {
    // 1. Traduzir títulos
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) el.innerText = translations[currentLang][key];
    });

    // 2. Atualizar Contador
    const t = calcularTempo();
    const langObj = translations[currentLang];
    const pad = (n) => n.toString().padStart(2, '0');
    document.getElementById('counter').innerText = `${t.anos} ${langObj.years}, ${t.meses} ${langObj.months}, ${t.dias} ${langObj.days} - ${pad(t.horas)}:${pad(t.minutos)}:${pad(t.segundos)}`;

    // 3. Atualizar contadores de próximos compromissos
    atualizarContadores();
}

document.getElementById('langSelector').addEventListener('change', (e) => {
    currentLang = e.target.value;
    atualizarDisplay();
    updateGameTextsForLang();
});

// wire game buttons
document.getElementById('playGameBtn').addEventListener('click', () => {
    iniciarJogoApelidos();
});
document.getElementById('checkGuessBtn').addEventListener('click', () => {
    conferirResposta();
});
document.getElementById('nicknameGuess').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') conferirResposta();
});

function updateGameTextsForLang() {
    // buttons and placeholders
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) el.innerText = translations[currentLang][key];
    });
    // placeholder
    const input = document.getElementById('nicknameGuess');
    if (input) {
        const ph = translations[currentLang] && translations[currentLang].placeholder_nickname ? translations[currentLang].placeholder_nickname : '';
        input.placeholder = ph;
    }
    // refresh hint if a round is active
    if (nicknameAtual) {
        document.getElementById('gameHint').innerText = `${translations[currentLang].hint_prefix || 'Dica:'} ${getNicknameHint(nicknameAtual)}`;
    } else {
        document.getElementById('gameHint').innerText = translations[currentLang].game_hint_start || 'Clique em JOGAR para começar.';
    }
}

setInterval(atualizarDisplay, 1000);
updateGameTextsForLang();
atualizarDisplay();
function getMagnetVocabulary(groups) {
    const vocabulary = new Map();
    for (const group of groups) {
        const emojiWords = new Map();
        for (const entry of group.emojiGroups || []) {
            for (const word of entry.words.split(/\s+/u)) emojiWords.set(word, entry);
        }
        for (const word of group.words.trim().split(/\s+/u)) {
            if (!vocabulary.has(word)) {
                vocabulary.set(word, { word, categories: [], emoji: '', animal: false });
            }
            const entry = vocabulary.get(word);
            const categories = entry.categories;
            if (!categories.includes(group.id)) categories.push(group.id);
            const emojiEntry = emojiWords.get(word);
            if (emojiEntry) {
                entry.emoji = emojiEntry.emoji;
                entry.animal = emojiEntry.animal === true;
            }
        }
    }
    return [...vocabulary.values()];
}

function pickMagnetRound(vocabulary, sentences, random = Math.random) {
    const remaining = [...new Set(sentences)];
    if (remaining.length < 6) {
        throw new Error('der skal være mindst 6 forskellige sætninger');
    }
    const chosenSentences = [];
    while (chosenSentences.length < 6) {
        const index = Math.floor(random() * remaining.length);
        chosenSentences.push(remaining.splice(index, 1)[0]);
    }
    const entries = new Map(vocabulary.map(entry => [entry.word, entry]));
    const words = chosenSentences.flatMap(sentence => sentence.split(/\s+/u).map(word => {
        const entry = entries.get(word);
        if (!entry) throw new Error(`ordet mangler i ordsamlingen: ${word}`);
        return entry;
    }));
    for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
    }
    return { sentences: chosenSentences, words };
}

function getSentenceDropIndex(wordBottom, lineY, wordCenter, centers) {
    if (Math.abs(wordBottom - lineY) > 40) return null;
    const index = centers.findIndex(center => wordCenter < center);
    return index === -1 ? centers.length : index;
}

function startWordMagnets() {
    const vocabulary = getMagnetVocabulary(WORD_MAGNET_GROUPS);
    const board = document.getElementById('board');
    const status = document.getElementById('status');
    const sentenceLine = document.getElementById('sentenceLine');
    const audioPlayer = document.getElementById('audioPlayer');
    const audioFeedback = document.getElementById('audioFeedback');
    const playSentence = document.getElementById('playSentence');
    let audioRequest = 0;
    let audioQueue = [];
    let playingSentence = false;
    let speakingTile = null;
    let tiles = [];
    let sentence = [];
    let drag = null;
    let topLayer = 0;
    let boardWidth = 0;

    function updatePlayButton() {
        const label = playingSentence ? 'stop afspilning' : 'afspil ordene på linjen';
        playSentence.disabled = sentence.length === 0;
        playSentence.setAttribute('aria-label', label);
        playSentence.title = label;
        playSentence.firstElementChild.textContent = playingSentence ? '■' : '▶';
    }

    function stopPlayback() {
        ++audioRequest;
        audioQueue = [];
        playingSentence = false;
        clearSpeakingWord();
        audioPlayer.pause();
        updatePlayButton();
    }

    function clearSpeakingWord() {
        if (!speakingTile) return;
        speakingTile.element.classList.remove('speaking');
        speakingTile.element.removeAttribute('aria-current');
        speakingTile = null;
    }

    function playSentenceWord(tile) {
        clearSpeakingWord();
        speakingTile = tile;
        playWord(tile.entry.word);
    }

    function playWord(word) {
        const request = ++audioRequest;
        audioFeedback.textContent = '';
        audioPlayer.pause();
        audioPlayer.src = `audio-ordmagnet/${encodeURIComponent(word)}.mp3`;
        audioPlayer.play().catch(error => {
            if (request !== audioRequest) return;
            console.error(`lyden for "${word}" kunne ikke afspilles`, error);
            audioFeedback.textContent = `lyden for "${word}" kunne ikke afspilles. prøv igen.`;
            stopPlayback();
        });
    }

    function playSingleWord(word) {
        stopPlayback();
        playWord(word);
    }

    playSentence.addEventListener('click', () => {
        if (playingSentence) {
            stopPlayback();
            return;
        }
        audioQueue = [...sentence];
        const tile = audioQueue.shift();
        if (tile === undefined) return;
        playingSentence = true;
        updatePlayButton();
        playSentenceWord(tile);
    });

    audioPlayer.addEventListener('playing', () => {
        if (!playingSentence || !speakingTile || audioPlayer.paused) return;
        const element = speakingTile.element;
        element.classList.add('speaking');
        element.setAttribute('aria-current', 'true');
        const wordRect = element.getBoundingClientRect();
        const lineRect = sentenceLine.getBoundingClientRect();
        if (wordRect.left < lineRect.left + 4) {
            sentenceLine.scrollLeft += wordRect.left - lineRect.left - 4;
        } else if (wordRect.right > lineRect.right - 4) {
            sentenceLine.scrollLeft += wordRect.right - lineRect.right + 4;
        }
    });

    audioPlayer.addEventListener('ended', () => {
        if (!playingSentence || !audioPlayer.ended) return;
        const tile = audioQueue.shift();
        if (tile === undefined) {
            stopPlayback();
        } else {
            playSentenceWord(tile);
        }
    });

    function moveTile(tile, x, y) {
        tile.x = Math.max(0, Math.min(x, board.clientWidth - tile.element.offsetWidth));
        tile.y = Math.max(0, Math.min(y, board.clientHeight - tile.element.offsetHeight));
        tile.element.style.left = `${tile.x}px`;
        tile.element.style.top = `${tile.y}px`;
    }

    function placeOnLine(tile, index) {
        sentence.splice(index, 0, tile);
        tile.element.classList.add('snapped');
        tile.element.style.removeProperty('left');
        tile.element.style.removeProperty('top');
        sentenceLine.insertBefore(tile.element, sentence[index + 1]?.element || null);
        tile.moved = true;
        if (playingSentence) stopPlayback();
        updatePlayButton();
    }

    function takeOffLine(tile) {
        const rect = tile.element.getBoundingClientRect();
        const boardRect = board.getBoundingClientRect();
        sentence.splice(sentence.indexOf(tile), 1);
        tile.element.classList.remove('snapped');
        board.appendChild(tile.element);
        moveTile(tile, rect.left - boardRect.left - board.clientLeft,
            rect.top - boardRect.top - board.clientTop);
        if (playingSentence) stopPlayback();
        updatePlayButton();
    }

    function snapTile(tile, pointerX) {
        const boardRect = board.getBoundingClientRect();
        const lineY = sentenceLine.getBoundingClientRect().bottom - boardRect.top - board.clientTop;
        const centers = sentence.map(item => {
            const rect = item.element.getBoundingClientRect();
            return rect.left + rect.width / 2 - boardRect.left - board.clientLeft;
        });
        const index = getSentenceDropIndex(tile.y + tile.element.offsetHeight,
            lineY, pointerX - boardRect.left - board.clientLeft, centers);
        if (index !== null) placeOnLine(tile, index);
    }

    function finishDrag(event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        if (event.currentTarget && event.currentTarget !== drag.tile.element) return;
        if (event.type === 'lostpointercapture' &&
            drag.tile.element.hasPointerCapture(event.pointerId)) return;
        const { tile, sentenceIndex, x, y } = drag;
        const element = tile.element;
        element.classList.remove('dragging');
        drag = null;
        if (element.hasPointerCapture(event.pointerId)) {
            element.releasePointerCapture(event.pointerId);
        }
        if (event.type === 'pointerup') {
            snapTile(tile, event.clientX);
        } else if (sentenceIndex !== -1) {
            placeOnLine(tile, sentenceIndex);
        } else {
            moveTile(tile, x, y);
        }
    }

    function newRound() {
        const round = pickMagnetRound(vocabulary, WORD_MAGNET_SENTENCES);
        stopPlayback();
        audioFeedback.textContent = '';
        if (drag) finishDrag({ pointerId: drag.pointerId });
        for (const tile of tiles) tile.element.remove();
        sentence = [];
        updatePlayButton();
        topLayer = 0;
        tiles = round.words.map(entry => {
            const element = document.createElement('button');
            element.type = 'button';
            element.className = 'word';
            if (entry.emoji) {
                const emoji = document.createElement('span');
                emoji.className = 'word-emoji';
                emoji.setAttribute('aria-hidden', 'true');
                emoji.textContent = `${entry.emoji} `;
                element.appendChild(emoji);
            }
            const text = document.createElement('span');
            text.className = 'word-text';
            text.textContent = entry.word;
            element.appendChild(text);
            const labels = entry.categories.map(id => WORD_MAGNET_GROUPS.find(group => group.id === id).label);
            element.setAttribute('aria-label', `${entry.word}, ${labels.join(', ')}`);
            element.title = labels.join(', ');
            board.appendChild(element);
            const tile = { entry, element, x: 0, y: 0, moved: false };

            element.addEventListener('pointerdown', event => {
                if (drag || !event.isPrimary || event.button !== 0) return;
                event.preventDefault();
                element.focus({ preventScroll: true });
                element.style.zIndex = String(++topLayer);
                const sentenceIndex = sentence.indexOf(tile);
                if (sentenceIndex !== -1) takeOffLine(tile);
                playSingleWord(entry.word);
                element.focus({ preventScroll: true });
                drag = { tile, pointerId: event.pointerId, startX: event.clientX,
                    startY: event.clientY, x: tile.x, y: tile.y, sentenceIndex };
                element.classList.add('dragging');
                element.setPointerCapture(event.pointerId);
            });
            element.addEventListener('pointermove', event => {
                if (!drag || event.pointerId !== drag.pointerId) return;
                drag.tile.moved = true;
                moveTile(drag.tile, drag.x + event.clientX - drag.startX,
                    drag.y + event.clientY - drag.startY);
            });
            element.addEventListener('pointerup', finishDrag);
            element.addEventListener('pointercancel', finishDrag);
            element.addEventListener('lostpointercapture', finishDrag);
            element.addEventListener('click', event => {
                if (event.detail === 0) playSingleWord(entry.word);
            });
            element.addEventListener('keydown', event => {
                if (drag) return;
                if (event.key === ' ') {
                    event.preventDefault();
                    playSingleWord(entry.word);
                    return;
                }
                const sentenceIndex = sentence.indexOf(tile);
                if (event.key === 'Enter') {
                    event.preventDefault();
                    if (sentenceIndex === -1) {
                        placeOnLine(tile, sentence.length);
                    } else {
                        takeOffLine(tile);
                        moveTile(tile, tile.x, tile.y + 70);
                    }
                    playSingleWord(entry.word);
                    element.focus({ preventScroll: true });
                    return;
                }
                const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0],
                    ArrowUp: [0, -1], ArrowDown: [0, 1] };
                const direction = directions[event.key];
                if (!direction) return;
                event.preventDefault();
                tile.moved = true;
                if (sentenceIndex !== -1 && direction[0]) {
                    const index = Math.max(0, Math.min(sentence.length - 1, sentenceIndex + direction[0]));
                    sentence.splice(sentenceIndex, 1);
                    placeOnLine(tile, index);
                    element.focus({ preventScroll: true });
                    return;
                }
                if (sentenceIndex !== -1) takeOffLine(tile);
                const step = event.shiftKey ? 30 : 5;
                element.style.zIndex = String(++topLayer);
                moveTile(tile, tile.x + direction[0] * step, tile.y + direction[1] * step);
            });
            return tile;
        });

        layoutTiles();
        boardWidth = board.clientWidth;
        status.textContent = `${tiles.length} ord fra 6 sætninger · ${WORD_MAGNET_SENTENCES.length} sætninger i samlingen`;
    }

    function layoutTiles() {
        const rows = [];
        let row = [];
        let width = 16;
        for (const tile of tiles) {
            if (tile.moved) continue;
            if (row.length && width + tile.element.offsetWidth > board.clientWidth - 16) {
                rows.push(row);
                row = [];
                width = 16;
            }
            row.push(tile);
            width += tile.element.offsetWidth + 10;
        }
        if (row.length) rows.push(row);
        const rowHeight = Math.max(...tiles.map(tile => tile.element.offsetHeight)) + 14;
        board.style.minHeight = `${Math.max(620, rows.length * rowHeight * 2 + 120)}px`;
        const startY = board.clientHeight - rows.length * rowHeight - 16;
        rows.forEach((items, index) => {
            let x = 16;
            for (const tile of items) {
                moveTile(tile, x, startY + index * rowHeight);
                x += tile.element.offsetWidth + 10;
            }
        });
    }

    new ResizeObserver(() => {
        if (boardWidth === board.clientWidth) return;
        boardWidth = board.clientWidth;
        if (drag) finishDrag({ pointerId: drag.pointerId });
        layoutTiles();
        for (const tile of tiles) {
            if (!sentence.includes(tile)) moveTile(tile, tile.x, tile.y);
        }
    }).observe(board);

    document.getElementById('newRound').addEventListener('click', newRound);
    newRound();
}

if (typeof module !== 'undefined') {
    module.exports = { getMagnetVocabulary, pickMagnetRound, getSentenceDropIndex };
}

if (typeof document !== 'undefined') {
    startWordMagnets();
}

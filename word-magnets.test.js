const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { groups, sentences } = require('./word-magnets-data.js');
const { getMagnetVocabulary, pickMagnetRound, getSentenceDropIndex } = require('./word-magnets.js');

const vocabulary = getMagnetVocabulary(groups);

test('word metadata contains distinct lowercase Danish words', () => {
    assert.equal(new Set(vocabulary.map(entry => entry.word)).size, vocabulary.length);
    for (const entry of vocabulary) {
        assert.match(entry.word, /^[a-zæøå]+$/u);
        assert.equal(new Set(entry.categories).size, entry.categories.length);
    }
    for (const word of ['drengen', 'løb', 'en', 'tur']) {
        assert.ok(vocabulary.some(entry => entry.word === word), word);
    }
});

test('ambiguous words retain every category without repeating a category', () => {
    assert.deepEqual(vocabulary.find(entry => entry.word === 'bager').categories, ['noun', 'verb']);
    assert.deepEqual(vocabulary.find(entry => entry.word === 'kunne').categories, ['verb']);
});

test('predefined sentences contain five words, animals and mostly short words', () => {
    assert.ok(sentences.length >= 60);
    assert.equal(new Set(sentences).size, sentences.length);
    for (const sentence of sentences) {
        const words = sentence.split(' ');
        assert.equal(words.length, 5, sentence);
        assert.ok(words.filter(word => word.length <= 6).length >= 4, sentence);
        for (const word of words) {
            assert.ok(vocabulary.some(entry => entry.word === word), word);
        }
        assert.ok(vocabulary.find(entry => entry.word === words[0]).animal, sentence);
    }
});

test('each round shuffles precisely the words of six different source sentences', () => {
    let seed = 1234;
    const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };
    const rounds = new Set();
    for (let i = 0; i < 100; i++) {
        const round = pickMagnetRound(vocabulary, sentences, random);
        assert.equal(round.words.length, 30);
        assert.equal(round.sentences.length, 6);
        assert.equal(new Set(round.sentences).size, 6);
        assert.ok(round.sentences.every(sentence => sentences.includes(sentence)));
        const sourceWords = round.sentences.flatMap(sentence => sentence.split(' '));
        const tileWords = round.words.map(entry => entry.word);
        assert.deepEqual([...tileWords].sort(), [...sourceWords].sort());
        assert.notDeepEqual(tileWords, sourceWords);
        assert.ok(new Set(tileWords).size < tileWords.length);
        rounds.add(tileWords.join(' '));
    }
    assert.equal(rounds.size, 100);
    assert.equal(vocabulary.length, getMagnetVocabulary(groups).length);
});

test('matching emojis cover animal inflections without becoming part of the word', () => {
    for (const word of ['kat', 'katten', 'katte', 'kattene']) {
        const entry = vocabulary.find(entry => entry.word === word);
        assert.equal(entry.emoji, '🐱');
        assert.equal(entry.animal, true);
        assert.equal(entry.word, word);
    }
    assert.equal(vocabulary.find(entry => entry.word === 'hund').emoji, '🐶');
    assert.equal(vocabulary.find(entry => entry.word === 'kage').emoji, '🍰');
    assert.equal(vocabulary.find(entry => entry.word === 'og').emoji, '');
    assert.equal(vocabulary.find(entry => entry.word === 'får').animal, true);
});

test('round selection rejects too few distinct sentences and missing word metadata', () => {
    assert.throws(() => pickMagnetRound(vocabulary, sentences.slice(0, 5)), /mindst 6/u);
    assert.throws(() => pickMagnetRound(vocabulary, Array(6).fill(sentences[0])), /mindst 6/u);
    assert.throws(() => pickMagnetRound([], sentences), /ordet mangler/u);
});

test('every sentence word has a nonempty MP3 recording', () => {
    const words = new Set(sentences.flatMap(sentence => sentence.split(' ')));
    for (const word of words) {
        const audio = fs.readFileSync(path.join(__dirname, 'audio-ordmagnet', `${word}.mp3`));
        assert.ok(audio.length > 100, word);
        const hasId3 = audio.subarray(0, 3).toString('ascii') === 'ID3';
        const hasFrame = audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0;
        assert.ok(hasId3 || hasFrame, `invalid MP3 header: ${word}`);
    }
});

test('words dropped near the line snap before, between, or after existing words', () => {
    assert.equal(getSentenceDropIndex(300, 300, 100, []), 0);
    assert.equal(getSentenceDropIndex(260, 300, 20, [50, 150]), 0);
    assert.equal(getSentenceDropIndex(340, 300, 100, [50, 150]), 1);
    assert.equal(getSentenceDropIndex(300, 300, 200, [50, 150]), 2);
});

test('words dropped outside the 40 pixel snap distance remain free', () => {
    assert.equal(getSentenceDropIndex(259, 300, 100, [50, 150]), null);
    assert.equal(getSentenceDropIndex(341, 300, 100, [50, 150]), null);
});

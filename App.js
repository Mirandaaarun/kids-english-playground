import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';

const RAW_LESSONS = [
  {
    id: 'animals',
    title: 'Animals',
    color: '#ffcf5c',
    words: [
      noun('cat', 'A small pet.', 'cat,animal'),
      noun('dog', 'A friendly pet.', 'dog,animal'),
      noun('bird', 'It can fly.', 'bird,animal'),
      noun('fish', 'It swims in water.', 'fish,animal'),
      noun('rabbit', 'It has long ears.', 'rabbit,animal'),
      noun('turtle', 'It has a shell.', 'turtle,animal'),
      noun('horse', 'A big animal people can ride.', 'horse,animal'),
      noun('cow', 'It gives milk.', 'cow,animal'),
      noun('sheep', 'It has soft wool.', 'sheep,animal'),
      noun('goat', 'It can climb well.', 'goat,animal'),
      noun('duck', 'It swims and says quack.', 'duck,animal'),
      noun('chicken', 'A farm bird.', 'chicken,animal'),
      noun('frog', 'It jumps and lives near water.', 'frog,animal'),
      noun('elephant', 'A very big animal.', 'elephant,animal'),
      noun('monkey', 'It likes to climb.', 'monkey,animal'),
      noun('lion', 'A big wild cat.', 'lion,animal'),
      noun('tiger', 'A striped wild cat.', 'tiger,animal')
    ]
  },
  {
    id: 'food',
    title: 'Food',
    color: '#8bd3dd',
    words: [
      noun('apple', 'A red or green fruit.', 'apple,food'),
      noun('banana', 'A long yellow fruit.', 'banana,food'),
      mass('rice', 'A common food.', 'rice,food'),
      mass('bread', 'A soft food for meals.', 'bread,food'),
      mass('milk', 'A white drink.', 'milk,drink'),
      mass('water', 'A clear drink.', 'water,drink'),
      noun('egg', 'A breakfast food.', 'egg,food'),
      mass('cheese', 'A yellow or white food.', 'cheese,food'),
      mass('soup', 'A warm food in a bowl.', 'soup,food'),
      mass('noodles', 'Long thin food.', 'noodles,food'),
      noun('pizza', 'A round food with cheese.', 'pizza,food'),
      noun('sandwich', 'Food between bread.', 'sandwich,food'),
      noun('carrot', 'An orange vegetable.', 'carrot,vegetable'),
      noun('potato', 'A brown vegetable.', 'potato,vegetable'),
      noun('orange', 'A sweet orange fruit.', 'orange,fruit'),
      mass('grapes', 'Small sweet fruit.', 'grapes,fruit'),
      noun('cookie', 'A small sweet snack.', 'cookie,food')
    ]
  },
  {
    id: 'school',
    title: 'School',
    color: '#b8e986',
    words: [
      noun('book', 'You read it.', 'book,school'),
      noun('pencil', 'You write with it.', 'pencil,school'),
      noun('bag', 'You carry school things in it.', 'backpack,school'),
      noun('desk', 'You work at it.', 'desk,school'),
      noun('teacher', 'A person who teaches.', 'teacher,classroom'),
      noun('friend', 'A person you like.', 'child,friend'),
      noun('classroom', 'A room for learning.', 'classroom,school'),
      noun('marker', 'You write with it.', 'marker,school'),
      noun('eraser', 'It removes pencil marks.', 'eraser,school'),
      noun('ruler', 'It helps measure things.', 'ruler,school'),
      noun('notebook', 'You write notes in it.', 'notebook,school'),
      noun('computer', 'A machine for work and games.', 'computer,school'),
      noun('scissors', 'They cut paper.', 'scissors,school'),
      mass('glue', 'It sticks things together.', 'glue,school'),
      mass('paper', 'You write or draw on it.', 'paper,school'),
      noun('crayon', 'You color with it.', 'crayon,school'),
      noun('map', 'It shows places.', 'map,school')
    ]
  },
  {
    id: 'home',
    title: 'Home',
    color: '#f7a1a1',
    words: [
      noun('bed', 'You sleep in it.', 'bed,home'),
      noun('door', 'You open and close it.', 'door,home'),
      noun('window', 'You look through it.', 'window,home'),
      noun('table', 'You put things on it.', 'table,home'),
      noun('lamp', 'It gives light.', 'lamp,home'),
      noun('toy', 'You play with it.', 'toy,home'),
      noun('chair', 'You sit on it.', 'chair,home'),
      noun('sofa', 'A soft seat.', 'sofa,home'),
      noun('kitchen', 'A room for cooking.', 'kitchen,home'),
      noun('bathroom', 'A room for washing.', 'bathroom,home'),
      noun('bedroom', 'A room for sleeping.', 'bedroom,home'),
      noun('mirror', 'You see yourself in it.', 'mirror,home'),
      noun('clock', 'It tells time.', 'clock,home'),
      noun('cup', 'You drink from it.', 'cup,home'),
      noun('plate', 'You eat from it.', 'plate,home'),
      noun('spoon', 'You eat soup with it.', 'spoon,home'),
      noun('blanket', 'It keeps you warm.', 'blanket,home')
    ]
  },
  {
    id: 'actions',
    title: 'Actions',
    color: '#c7b9ff',
    words: [
      verb('run', 'Move fast.', 'running,child'),
      verb('jump', 'Go up and down.', 'jumping,child'),
      verb('read', 'Look at words.', 'reading,child'),
      verb('write', 'Make words.', 'writing,child'),
      verb('eat', 'Have food.', 'eating,child'),
      verb('drink', 'Have a drink.', 'drinking,child'),
      verb('sleep', 'Rest at night.', 'sleeping,child'),
      verb('walk', 'Move slowly on your feet.', 'walking,child'),
      verb('talk', 'Use words with people.', 'talking,child'),
      verb('listen', 'Use your ears.', 'listening,child'),
      verb('draw', 'Make a picture.', 'drawing,child'),
      verb('sing', 'Make music with your voice.', 'singing,child'),
      verb('dance', 'Move to music.', 'dancing,child'),
      verb('swim', 'Move in water.', 'swimming,child'),
      verb('play', 'Have fun.', 'playing,child'),
      verb('open', 'Move something so you can go in.', 'opening,door'),
      verb('close', 'Shut something.', 'closing,door')
    ]
  },
  {
    id: 'feelings',
    title: 'Feelings',
    color: '#f6c177',
    words: [
      adjective('happy', 'Feeling good.', 'happy,child'),
      adjective('sad', 'Not happy.', 'sad,child'),
      adjective('tired', 'Needing rest.', 'tired,child'),
      adjective('hungry', 'Wanting food.', 'hungry,child'),
      adjective('cold', 'Not warm.', 'cold,person'),
      adjective('hot', 'Very warm.', 'hot,summer'),
      adjective('angry', 'Feeling mad.', 'angry,child'),
      adjective('scared', 'Feeling afraid.', 'scared,child'),
      adjective('excited', 'Very happy about something.', 'excited,child'),
      adjective('bored', 'Not interested.', 'bored,child'),
      adjective('sleepy', 'Ready to sleep.', 'sleepy,child'),
      adjective('sick', 'Not feeling well.', 'sick,child'),
      adjective('shy', 'Quiet with people.', 'shy,child'),
      adjective('proud', 'Happy about doing well.', 'proud,child'),
      adjective('surprised', 'Feeling something unexpected.', 'surprised,child'),
      adjective('calm', 'Quiet and relaxed.', 'calm,child'),
      adjective('worried', 'Thinking something may be wrong.', 'worried,child')
    ]
  }
];

const LESSONS = addImages(RAW_LESSONS);
const PRAISE = ['Great sentence!', 'Nice English!', 'You got it!', 'Say it again!'];
const ALL_WORDS = LESSONS.flatMap(lesson => lesson.words);
const PHOTO_WORDS = ALL_WORDS.filter(item => item.type === 'noun' || item.type === 'mass');
const PHOTO_FRAMES = [
  { id: 'this', label: 'This is', build: item => `This is ${nounPhrase(item)}.` },
  { id: 'see', label: 'I see', build: item => `I see ${nounPhrase(item)}.` },
  { id: 'like', label: 'I like', build: item => `I like ${likePhrase(item)}.` }
];

export default function App() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [quizWord, setQuizWord] = useState(null);
  const [message, setMessage] = useState('Listen to the sentence, then say it out loud.');
  const [photoUri, setPhotoUri] = useState(null);
  const [photoWord, setPhotoWord] = useState(PHOTO_WORDS[0]);
  const [photoFrame, setPhotoFrame] = useState(PHOTO_FRAMES[0]);
  const [builderSelection, setBuilderSelection] = useState([]);
  const [builderMessage, setBuilderMessage] = useState('Tap the words in the right order.');

  const lesson = LESSONS[lessonIndex];
  const card = lesson.words[cardIndex];
  const exampleSentence = card.sentences[sentenceIndex % card.sentences.length];
  const photoSentence = photoFrame.build(photoWord);

  const quizChoices = useMemo(() => {
    const current = quizWord || card;
    const distractors = shuffle(ALL_WORDS.filter(item => item.word !== current.word)).slice(0, 3);
    return shuffle([current, ...distractors]);
  }, [quizWord, card]);

  const builderTiles = useMemo(() => {
    return shuffle(sentenceToTiles(exampleSentence)).map((text, index) => ({
      id: `${exampleSentence}-${text}-${index}`,
      text
    }));
  }, [exampleSentence]);

  const selectedTiles = builderSelection
    .map(id => builderTiles.find(tile => tile.id === id))
    .filter(Boolean);
  const builtSentence = selectedTiles.map(tile => tile.text).join(' ');

  const speak = text => {
    Speech.stop();
    Speech.speak(text, {
      language: 'en-US',
      rate: 0.76,
      pitch: 1.08
    });
  };

  const resetBuilder = note => {
    setBuilderSelection([]);
    setBuilderMessage(note || 'Tap the words in the right order.');
  };

  const chooseLesson = index => {
    setLessonIndex(index);
    setCardIndex(0);
    setSentenceIndex(0);
    setQuizWord(null);
    setMessage('New topic. Listen, repeat, then try the quiz.');
    resetBuilder('New sentence. Build it in order.');
  };

  const nextCard = () => {
    setCardIndex(value => (value + 1) % lesson.words.length);
    setSentenceIndex(0);
    setQuizWord(null);
    setMessage('Listen to the sentence, then say it out loud.');
    resetBuilder('New sentence. Build it in order.');
  };

  const nextSentence = () => {
    const next = (sentenceIndex + 1) % card.sentences.length;
    setSentenceIndex(next);
    resetBuilder('New sentence. Build it in order.');
    speak(card.sentences[next]);
  };

  const startQuiz = () => {
    setQuizWord(card);
    setMessage(`Which picture matches: "${exampleSentence}"`);
    speak(exampleSentence);
  };

  const answerQuiz = choice => {
    const target = quizWord || card;
    if (choice.word === target.word) {
      const praise = PRAISE[(stars + target.word.length) % PRAISE.length];
      setStars(value => value + 1);
      setMessage(`${praise} ${target.sentences[0]}`);
      speak(`${praise} ${target.sentences[0]}`);
      setTimeout(nextCard, 1100);
      return;
    }

    setMessage(`Try again. Listen: ${target.sentences[0]}`);
    speak(`Try again. ${target.sentences[0]}`);
  };

  const chooseBuilderTile = tile => {
    if (builderSelection.includes(tile.id)) {
      setBuilderSelection(value => value.filter(id => id !== tile.id));
      return;
    }

    const nextSelection = [...builderSelection, tile.id];
    setBuilderSelection(nextSelection);
    const nextSentence = nextSelection
      .map(id => builderTiles.find(item => item.id === id)?.text)
      .filter(Boolean)
      .join(' ');
    setBuilderMessage(nextSentence || 'Tap the words in the right order.');
  };

  const checkBuilder = () => {
    const expected = normalizeSentence(exampleSentence);
    const actual = normalizeSentence(builtSentence);

    if (actual === expected) {
      setStars(value => value + 1);
      setBuilderMessage('Perfect! Now say it out loud.');
      speak(exampleSentence);
      return;
    }

    setBuilderMessage('Almost. Try the same words in a new order.');
    speak(exampleSentence);
  };

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.85
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setMessage('Nice photo. Choose a word and sentence.');
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setMessage('Camera permission is needed to take a photo.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.85
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setMessage('Great photo. Choose a word and sentence.');
    }
  };

  const choosePhotoWord = item => {
    setPhotoWord(item);
    const sentence = photoFrame.build(item);
    setMessage(sentence);
    speak(sentence);
  };

  const choosePhotoFrame = frame => {
    setPhotoFrame(frame);
    const sentence = frame.build(photoWord);
    setMessage(sentence);
    speak(sentence);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.screen}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.kicker}>English MVP</Text>
            <Text style={styles.title}>See & Say</Text>
          </View>
          <View style={styles.starBox}>
            <Ionicons name="star" size={24} color="#f4a900" />
            <Text style={styles.starText}>{stars}</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {LESSONS.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => chooseLesson(index)}
              style={[
                styles.tab,
                lessonIndex === index && { backgroundColor: item.color }
              ]}
            >
              <Text style={styles.tabText}>{item.title}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={[styles.card, { borderColor: lesson.color }]}>
          <Image source={{ uri: card.imageUrl }} style={styles.cardImage} accessibilityLabel={card.word} />
          <Text style={styles.word}>{card.word}</Text>
          <Text style={styles.clue}>{card.clue}</Text>

          <View style={styles.sentenceCard}>
            <Text style={styles.sentenceLabel}>Example sentence</Text>
            <Text style={styles.exampleSentence}>{exampleSentence}</Text>
          </View>

          <View style={styles.actions}>
            <Pressable style={styles.primaryButton} onPress={() => speak(exampleSentence)}>
              <Ionicons name="volume-high" size={22} color="#ffffff" />
              <Text style={styles.primaryText}>Listen</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={nextSentence}>
              <Ionicons name="repeat" size={22} color="#243047" />
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={nextCard}>
              <Ionicons name="arrow-forward" size={22} color="#243047" />
            </Pressable>
          </View>
        </View>

        <View style={styles.quizPanel}>
          <View style={styles.panelHeader}>
            <Text style={styles.quizTitle}>Sentence Quiz</Text>
            <Pressable style={styles.soundButton} onPress={startQuiz}>
              <Ionicons name="sparkles" size={20} color="#ffffff" />
              <Text style={styles.soundText}>Play</Text>
            </Pressable>
          </View>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.choiceGrid}>
            {quizChoices.map(choice => (
              <Pressable
                key={`${choice.word}-${choice.imageUrl}`}
                style={styles.choice}
                onPress={() => answerQuiz(choice)}
              >
                <Image source={{ uri: choice.imageUrl }} style={styles.choiceImage} accessibilityLabel={choice.word} />
                <Text style={styles.choiceText}>{choice.word}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.builderPanel}>
          <View style={styles.panelHeader}>
            <Text style={styles.photoTitle}>Build the Sentence</Text>
            <Pressable style={styles.soundButton} onPress={() => speak(exampleSentence)}>
              <Ionicons name="ear" size={20} color="#ffffff" />
              <Text style={styles.soundText}>Hear</Text>
            </Pressable>
          </View>

          <Text style={styles.builderTarget}>{builtSentence || '...'}</Text>
          <Text style={styles.builderHint}>{builderMessage}</Text>

          <View style={styles.tileGrid}>
            {builderTiles.map(tile => {
              const selected = builderSelection.includes(tile.id);
              return (
                <Pressable
                  key={tile.id}
                  style={[styles.wordTile, selected && styles.wordTileSelected]}
                  onPress={() => chooseBuilderTile(tile)}
                >
                  <Text style={styles.wordTileText}>{tile.text}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.actions}>
            <Pressable style={styles.photoButton} onPress={checkBuilder}>
              <Ionicons name="checkmark" size={21} color="#ffffff" />
              <Text style={styles.primaryText}>Check</Text>
            </Pressable>
            <Pressable style={styles.clearButton} onPress={() => resetBuilder()}>
              <Ionicons name="refresh" size={21} color="#243047" />
            </Pressable>
          </View>
        </View>

        <View style={styles.photoPanel}>
          <View style={styles.panelHeader}>
            <Text style={styles.photoTitle}>Photo Sentence</Text>
            <Pressable style={styles.soundButton} onPress={() => speak(photoSentence)}>
              <Ionicons name="chatbubble-ellipses" size={20} color="#ffffff" />
              <Text style={styles.soundText}>Say</Text>
            </Pressable>
          </View>

          <View style={styles.photoBox}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photo} />
            ) : (
              <View style={styles.photoEmpty}>
                <Ionicons name="image" size={46} color="#56606f" />
                <Text style={styles.photoEmptyText}>Add a real photo</Text>
              </View>
            )}
          </View>

          <View style={styles.actions}>
            <Pressable style={styles.photoButton} onPress={pickPhoto}>
              <Ionicons name="images" size={21} color="#ffffff" />
              <Text style={styles.primaryText}>Choose</Text>
            </Pressable>
            <Pressable style={styles.photoButton} onPress={takePhoto}>
              <Ionicons name="camera" size={21} color="#ffffff" />
              <Text style={styles.primaryText}>Camera</Text>
            </Pressable>
          </View>

          <Text style={styles.sentenceText}>{photoSentence}</Text>

          <View style={styles.frameRow}>
            {PHOTO_FRAMES.map(frame => (
              <Pressable
                key={frame.id}
                style={[
                  styles.frameChip,
                  photoFrame.id === frame.id && styles.frameChipActive
                ]}
                onPress={() => choosePhotoFrame(frame)}
              >
                <Text style={styles.frameChipText}>{frame.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.wordChips}>
            {PHOTO_WORDS.map(item => (
              <Pressable
                key={`photo-${item.word}`}
                style={[
                  styles.wordChip,
                  photoWord.word === item.word && styles.wordChipActive
                ]}
                onPress={() => choosePhotoWord(item)}
              >
                <Image source={{ uri: item.imageUrl }} style={styles.wordChipImage} accessibilityLabel={item.word} />
                <Text style={styles.wordChipText}>{item.word}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function noun(name, clue, imageQuery) {
  return createWord(name, clue, 'noun', imageQuery);
}

function mass(name, clue, imageQuery) {
  return createWord(name, clue, 'mass', imageQuery);
}

function verb(name, clue, imageQuery) {
  return createWord(name, clue, 'verb', imageQuery);
}

function adjective(name, clue, imageQuery) {
  return createWord(name, clue, 'adjective', imageQuery);
}

function createWord(name, clue, type, imageQuery) {
  return {
    word: name,
    clue,
    type,
    imageQuery,
    sentences: makeSentences(name, type)
  };
}

function addImages(lessons) {
  let lock = 100;
  return lessons.map(lesson => ({
    ...lesson,
    words: lesson.words.map(item => ({
      ...item,
      imageUrl: makeImageUrl(item.imageQuery, lock++)
    }))
  }));
}

function makeImageUrl(query, lock) {
  const primaryQuery = query.split(',')[0].trim().replace(/\s+/g, ',');
  return `https://loremflickr.com/640/480/${primaryQuery}?lock=${lock}`;
}

function makeSentences(name, type) {
  if (type === 'verb') {
    return [`I can ${name}.`, `Let us ${name}.`, `I ${name} every day.`];
  }

  if (type === 'adjective') {
    return [`I am ${name}.`, `She is ${name}.`, `The child is ${name}.`];
  }

  if (type === 'mass') {
    return [`I see ${name}.`, `I like ${name}.`, `This is ${name}.`];
  }

  return [`I see ${nounPhrase({ word: name, type })}.`, `This is ${nounPhrase({ word: name, type })}.`, `I like ${likePhrase({ word: name, type })}.`];
}

function sentenceToTiles(sentence) {
  return sentence.replace('.', '').split(' ');
}

function normalizeSentence(sentence) {
  return sentence.trim().toLowerCase().replace(/[.?!]/g, '');
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function nounPhrase(item) {
  if (item.type === 'mass') {
    return item.word;
  }

  const article = /^[aeiou]/.test(item.word) ? 'an' : 'a';
  return `${article} ${item.word}`;
}

function likePhrase(item) {
  if (item.type === 'mass') {
    return item.word;
  }

  if (item.word.endsWith('s')) {
    return item.word;
  }

  return `${item.word}s`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f1df'
  },
  screen: {
    padding: 20,
    paddingBottom: 36
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  headerText: {
    flex: 1,
    paddingRight: 12
  },
  kicker: {
    color: '#56606f',
    fontSize: 15,
    fontWeight: '700'
  },
  title: {
    color: '#243047',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0
  },
  starBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  starText: {
    color: '#243047',
    fontSize: 20,
    fontWeight: '900'
  },
  tabs: {
    gap: 8,
    marginBottom: 16,
    paddingRight: 2
  },
  tab: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    minWidth: 92,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  tabText: {
    color: '#243047',
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'center'
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 4,
    marginBottom: 16,
    padding: 18
  },
  cardImage: {
    backgroundColor: '#f0e4c5',
    borderRadius: 8,
    height: 190,
    width: '100%'
  },
  word: {
    color: '#243047',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 14,
    textTransform: 'uppercase'
  },
  clue: {
    color: '#56606f',
    fontSize: 18,
    lineHeight: 25,
    marginTop: 6,
    maxWidth: 300,
    textAlign: 'center'
  },
  sentenceCard: {
    backgroundColor: '#f7f1df',
    borderRadius: 8,
    marginTop: 16,
    padding: 14,
    width: '100%'
  },
  sentenceLabel: {
    color: '#56606f',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 4,
    textTransform: 'uppercase'
  },
  exampleSentence: {
    color: '#243047',
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 32
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#ef5d60',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    minHeight: 52,
    paddingHorizontal: 22
  },
  primaryText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900'
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#f0e4c5',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 52,
    width: 56
  },
  quizPanel: {
    backgroundColor: '#243047',
    borderRadius: 8,
    marginBottom: 16,
    padding: 16
  },
  panelHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  quizTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900'
  },
  soundButton: {
    alignItems: 'center',
    backgroundColor: '#3a9d8f',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 14
  },
  soundText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900'
  },
  message: {
    color: '#f7f1df',
    fontSize: 17,
    lineHeight: 24,
    marginBottom: 14
  },
  choiceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  choice: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    minHeight: 128,
    overflow: 'hidden',
    paddingBottom: 10,
    width: '47.5%'
  },
  choiceImage: {
    backgroundColor: '#f0e4c5',
    height: 82,
    width: '100%'
  },
  choiceText: {
    color: '#243047',
    fontSize: 17,
    fontWeight: '900',
    marginTop: 8,
    paddingHorizontal: 6,
    textAlign: 'center',
    textTransform: 'uppercase'
  },
  builderPanel: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 16,
    padding: 16
  },
  builderTarget: {
    backgroundColor: '#f7f1df',
    borderRadius: 8,
    color: '#243047',
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 33,
    minHeight: 72,
    padding: 14
  },
  builderHint: {
    color: '#56606f',
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 23,
    marginTop: 10
  },
  tileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14
  },
  wordTile: {
    backgroundColor: '#f0e4c5',
    borderColor: '#f0e4c5',
    borderRadius: 8,
    borderWidth: 2,
    paddingHorizontal: 14,
    paddingVertical: 11
  },
  wordTileSelected: {
    backgroundColor: '#ffcf5c',
    borderColor: '#243047'
  },
  wordTileText: {
    color: '#243047',
    fontSize: 18,
    fontWeight: '900'
  },
  clearButton: {
    alignItems: 'center',
    backgroundColor: '#f0e4c5',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 52,
    width: 56
  },
  photoPanel: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16
  },
  photoTitle: {
    color: '#243047',
    fontSize: 24,
    fontWeight: '900'
  },
  photoBox: {
    backgroundColor: '#f0e4c5',
    borderRadius: 8,
    height: 210,
    marginBottom: 14,
    overflow: 'hidden'
  },
  photo: {
    height: '100%',
    width: '100%'
  },
  photoEmpty: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center'
  },
  photoEmptyText: {
    color: '#56606f',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 8
  },
  photoButton: {
    alignItems: 'center',
    backgroundColor: '#3a9d8f',
    borderRadius: 8,
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 52
  },
  sentenceText: {
    color: '#243047',
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 33,
    marginTop: 16,
    textAlign: 'center'
  },
  frameRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16
  },
  frameChip: {
    alignItems: 'center',
    backgroundColor: '#f7f1df',
    borderColor: '#f0e4c5',
    borderRadius: 8,
    borderWidth: 2,
    flex: 1,
    justifyContent: 'center',
    minHeight: 44
  },
  frameChipActive: {
    backgroundColor: '#ffcf5c',
    borderColor: '#243047'
  },
  frameChipText: {
    color: '#243047',
    fontSize: 15,
    fontWeight: '900'
  },
  wordChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16
  },
  wordChip: {
    alignItems: 'center',
    backgroundColor: '#f7f1df',
    borderColor: '#f0e4c5',
    borderRadius: 8,
    borderWidth: 2,
    flexDirection: 'row',
    gap: 7,
    overflow: 'hidden',
    paddingRight: 10
  },
  wordChipActive: {
    backgroundColor: '#ffcf5c',
    borderColor: '#243047'
  },
  wordChipImage: {
    backgroundColor: '#f0e4c5',
    height: 38,
    width: 46
  },
  wordChipText: {
    color: '#243047',
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase'
  }
});

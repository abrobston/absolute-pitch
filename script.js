const standard = 440;
const ratio = Math.pow(2, 1/12);

const pitchClasses = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"];

let octave = 2;
let current = standard / 4;

let notes = [{
  note: "A",
  octave: octave,
  hertz: current
}];

let downToF = [];
let upToC = [];

for (let i = 0; i < pitchClasses.length; i++) {
  let pitchClass = pitchClasses[i];
  if (pitchClass === "C") {
    octave++;
  }
  if (pitchClass !== "A") {
  current *= ratio;
  notes.push({
    note: pitchClass,
    octave: octave,
    hertz: current
  });
  }
  
  switch (pitchClass) {
    case "F":
    case "F#":
    case "G":
    case "G#":
      downToF.push({
        note: pitchClass,
        octave: octave - 1,
        hertz: current / 2
      });
      break;
    case "A":
    case "A#":
    case "B":
    case "C":
      upToC.push({
        note: pitchClass,
        octave: octave + 3,
        hertz: current * 8
      });
      break;
  }    
}

let octaveFromA3 = notes.map(n => {
  return {
    note: n.note,
    octave: n.octave + 1,
    hertz: n.hertz * 2
  };
});

let octaveFromA4 = notes.map(n => {
  return {
    note: n.note,
    octave: n.octave + 2,
    hertz: n.hertz * 4
  }
});

notes = downToF.concat(notes, octaveFromA3, octaveFromA4, upToC);

$(() => {
  let answer = null;
  let oscillator = null;
  let isPlaying = false;
  $("#play").on("click", () => {
    if (isPlaying) {
      oscillator.stop();
      isPlaying = false;
      return;
    }
    if (answer === null) {
      let phoneMode = $("#phone-mode").is(":checked");
      do {
        answer = notes[Math.floor(Math.random() * notes.length)];
      } while (!phoneMode || answer.octave < 3);
      let context = new (window.AudioContext || window.webkitAudioContext)();
      oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(answer.hertz, context.currentTime);
      oscillator.connect(context.destination);
    }
    isPlaying = true;
    oscillator.start();
    setTimeout(3000, () => {
      oscillator.stop();
      isPlaying = false;
    });
    
    
  });
  
  $(".key").on("click", e => {
    if (answer === null) {
      return;
    }
    let pitchClass = $(e.currentTarget).data("pitch-class");
    if (pitchClass === answer.note) {
      $("#result").text("Correct");
      if (isPlaying) {
        isPlaying = false;
        oscillator.stop();
      }
      answer = null;
      oscillator = null;
    } else {
      $("#result").text("Incorrect");
    }
  });
});








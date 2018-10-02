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
      upToC.push
      
}



let nextOctave = notes.map(n => {
  return {
    note: n.note,
    octave: n.octave + 1,
    hertz: n.hertz * 2
  };
});

let prevOctave = notes.map(n => {
  return {
    note: n.note,
    octave: n.octave - 1,
    hertz: n.hertz / 2
  }
});








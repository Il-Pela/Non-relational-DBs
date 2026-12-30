// npm run quiz 01 -> turns instructor/quizzes/01-....yaml into a Google Apps Script that creates the Form.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { course, findModule, readYaml, root } from "./course.mjs";

const module = findModule(process.argv[2]);
const source = join(root, "instructor", "quizzes", `${module.id}.yaml`);
if (!existsSync(source)) { console.error(`I can't find ${source}`); process.exit(1); }
const quiz = readYaml(source);

quiz.questions.forEach((q, i) => {
  const answers = [q.answer].flat();
  const problem =
    !q.question ? "has no text" :
    new Set(q.options).size !== q.options.length ? "has the same option twice" :
    !answers.length || !answers.every((a) => q.options.includes(a)) ? "has an answer that is not one of the options" : "";
  if (problem) { console.error(`Question ${i + 1} ${problem}`); process.exit(1); }
});

function createQuiz() {
  const form = FormApp.create(QUIZ.title);
  form.setIsQuiz(true).setShuffleQuestions(true).setDescription(QUIZ.description);
  form.addTextItem().setTitle("Name and surname").setRequired(true);
  QUIZ.questions.forEach(function (q) {
    const answers = [].concat(q.answer);
    const item = Array.isArray(q.answer) ? form.addCheckboxItem() : form.addMultipleChoiceItem();
    item.setTitle(q.question).setPoints(q.points || 1).setRequired(true);
    const options = q.options.map(function (o) { return [Math.random(), o]; }).sort().map(function (pair) { return pair[1]; });
    item.setChoices(options.map(function (o) { return item.createChoice(o, answers.indexOf(o) !== -1); }));
    const feedback = FormApp.createFeedback().setText(q.explanation).build();
    item.setFeedbackForCorrect(feedback);
    item.setFeedbackForIncorrect(feedback);
  });
  Logger.log("Edit it here: " + form.getEditUrl());
  Logger.log("Share this link: " + form.getPublishedUrl());
}

const data = { title: `${course.title}: ${quiz.title}`, description: quiz.description ?? "", questions: quiz.questions };
const outDir = join(root, "instructor", "generated");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${module.id}.gs`);
writeFileSync(out, `// Paste into a new project on https://script.google.com, then run createQuiz.\nconst QUIZ = ${JSON.stringify(data, null, 2)};\n\n${createQuiz}\n`);
console.log(`\n✅ ${quiz.questions.length} questions written to ${out}\n\n1. Open https://script.google.com and create a new project\n2. Paste the file and press Run\n3. The links to your Form appear in the log\n`);

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { buildStudentReview } from "./teacher-review";
import { parseGrade } from "./grade-validation";

describe("teacher results", () => {
  test("includes saved pretest essay answers in teacher grading", () => {
    const review = buildStudentReview({ schemaVersion: 4, quiz: { submitted: true, score: 0, answers: {} }, activityStates: { pretest: { essays: { pe1: "Bukti sumber energi" }, attitude: { pa1: 5 } } } });
    assert.equal(review.pretest.submitted, true);
    assert.equal(review.pretest.score, 0);
    assert.equal(review.essays.find((essay) => essay.key === "pretest:pe1")?.answer, "Bukti sumber energi");
    assert.equal(review.pretest.attitude[0]?.value, 5);
  });
  test("keeps quiz scores independent from fully completed activities", () => {
    const review = buildStudentReview({ schemaVersion: 4, activityStates: { activity1: { quizSubmitted: true, quizScore: 60 }, activity2: { quizSubmitted: true, quizScore: 80, challengeSent: true, reflectionSent: true } } });
    assert.equal(review.activities[0]?.quizScore, 60);
    assert.equal(review.activities[0]?.completed, false);
    assert.equal(review.completedActivities, 1);
  });
  test("recognizes activity 5 submission without inventing a quiz grade", () => {
    const review = buildStudentReview({ schemaVersion: 4, activityStates: { activity5: { submitted: true, changeSaved: true, reflectionSent: true } } });
    assert.equal(review.activities[4]?.submitted, true);
    assert.equal(review.activities[4]?.quizSubmitted, false);
    assert.equal(review.completedActivities, 1);
  });
  test("accepts integer grades 0–100 and rejects blank or invalid grades", () => {
    assert.equal(parseGrade("0"), 0);
    assert.equal(parseGrade("100"), 100);
    for (const value of ["", " ", "NaN", "85.5", "-1", "101"]) assert.equal(parseGrade(value), null);
  });
});
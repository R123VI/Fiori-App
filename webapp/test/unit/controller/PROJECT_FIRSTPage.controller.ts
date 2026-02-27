/*global QUnit*/
import Controller from "projectfirst/controller/PROJECT_FIRST.controller";

QUnit.module("PROJECT_FIRST Controller");

QUnit.test("I should test the PROJECT_FIRST controller", function (assert: Assert) {
	const oAppController = new Controller("PROJECT_FIRST");
	oAppController.onInit();
	assert.ok(oAppController);
});
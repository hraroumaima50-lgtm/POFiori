/*global QUnit*/

sap.ui.define([
	"apppo/poproject/controller/MyViewPO.controller"
], function (Controller) {
	"use strict";

	QUnit.module("MyViewPO Controller");

	QUnit.test("I should test the MyViewPO controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});

sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/m/HBox",
    "sap/m/MessageToast"
], function (Dialog, Button, Input, Label, VBox, HBox, MessageToast) {
    "use strict";

    return {

        onCreate: function () {
            debugger;

            // INPUT FIELDS (NO ID)
            var oName = new Input({ width: "200px" });
            var oPhone = new Input({ width: "200px", maxLength: 10 });

            // SAVE BUTTON
            var oSaveBtn = new Button({
                text: "Save",
                enabled: false,
                press: function () {
                    debugger;

                    let oModel = sap.ui.core.Element
                        .getElementById("project1::patientList--fe::table::patient::LineItem::CustomAction::CreateNew")
                        .getModel();

                    // Auto-generate ID
                    let autoId = "PEOL" + Math.floor(1000 + Math.random() * 9000);

                    let oContext = oModel.bindContext("/createpatient(...)");

                    oContext.setParameter("Name", oName.getValue());
                    oContext.setParameter("Phone", oPhone.getValue());
                    oContext.setParameter("Id", autoId);

                    oContext.execute().then(function () {
                        var result = oContext.getBoundContext().getObject();
                        MessageToast.show(result.value);   
                    }).catch(function (err) {
                        MessageToast.show("Error!");
                        console.error(err);
                    });
                }
            });

            // DRAFT BUTTON
            var oDraftBtn = new Button({
                text: "Draft",
                enabled: false,
                press: async function () {
                    debugger;

                    let oModel = sap.ui.core.Element
                        .getElementById("project1::patientList--fe::table::patient::LineItem::CustomAction::CreateNew")
                        .getModel();

                    // Auto-generate ID for draft
                    let autoId = "PEOL" + Math.floor(1000 + Math.random() * 9000);

                    let oContext = oModel.bindContext("/createpatientdraft1(...)");

                    oContext.setParameter("Name", oName.getValue());
                    oContext.setParameter("Phone", oPhone.getValue());
                    oContext.setParameter("Id", autoId);

                    await oContext.execute();
                    MessageToast.show("Draft Saved!");
                }
            });

            // CANCEL BUTTON
            var oCancelBtn = new Button({
                text: "Cancel",
                press: function () {
                    oDialog.close();
                }
            });

            // VALIDATION (ONLY NAME + PHONE)
            function validate() {
                debugger
                var valid =
                    oName.getValue().trim() &&
                    /^[0-9]{10}$/.test(oPhone.getValue());

                oSaveBtn.setEnabled(valid);
                oDraftBtn.setEnabled(valid);
            }

            oName.attachLiveChange(validate);
            oPhone.attachLiveChange(validate);

            // UI Layout (NO ID FIELD)
            var oVBox = new VBox({
                items: [
                    new HBox({ items: [new Label({ text: "Name:", width: "120px" }), oName] }),
                    new HBox({ items: [new Label({ text: "Phone:", width: "120px" }), oPhone] })
                ]
            });

            // DIALOG
            var oDialog = new Dialog({
                title: "Patient Details",
                contentWidth: "420px",
                content: [oVBox],
                buttons: [oSaveBtn, oDraftBtn, oCancelBtn],
                afterClose: function () { oDialog.destroy(); }
            });

            oDialog.open();
        }
    };
});

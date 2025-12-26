sap.ui.define([], function () {
    'use strict';
    return {
        onPress: function (oEvent) {
            const oView = sap.ui.core.Component.getOwnerComponentFor(
                oEvent.getSource()
            ).getRootControl();

            if (!this.oDefaultDialog) {

                this.oDefaultDialog = new sap.m.Dialog({
                    title: "Patient Details",
                    content: new sap.m.List({
                        items: {
                            path: "/patient",
                            template: new sap.m.StandardListItem({
                                 title: "{patientName}",
                                counter: "{patientPhoneNo}"
                            })
                        }
                    }),
                    beginButton: new sap.m.Button({
                        type: "Emphasized",
                        text: "OK",
                        press: function () {
                            this.oDefaultDialog.close();
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        text: "Close",
                        press: function () {
                            this.oDefaultDialog.close();
                            
                        }.bind(this)
                    })
                });
                this.oDefaultDialog.setModel(oView.getModel());
                oView.addDependent(this.oDefaultDialog);
            }

            this.oDefaultDialog.open();
        }
        
        
    };
});


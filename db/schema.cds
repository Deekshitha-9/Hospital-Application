namespace db;

entity patient {
      //  @Core.Computed:true
  key patientId      : String(20) @UI.Placeholder: 'patientId';
      patientName    : String(30);
      patientPhoneNo : String(10);
      patienttovisit : Composition of many Visit
                         on patienttovisit.patientId = patientId;
}

entity Visit {
  key visitId        : Integer;
  key patientId      : String(20);
      totalCost      : Decimal(10, 3);
      visitedOn      : Date;
      patientStatus  : String(20);
      visittopatient : Association to one patient
                         on visittopatient.patientId = patientId;


}

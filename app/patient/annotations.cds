using myservice as service from '../../srv/service';
annotate service.patient with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'patientName',
                Value : patientName,
            },
            {
                $Type : 'UI.DataField',
                Label : 'patientPhoneNo',
                Value : patientPhoneNo,
            },
            {
                $Type : 'UI.DataField',
                Value : patientId,
                Label : 'patientId',
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'visit',
            ID : 'visit',
            Target : 'patienttovisit/@UI.LineItem#visit1',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'patientName',
            Value : patientName,
        },
        {
            $Type : 'UI.DataField',
            Label : 'patientPhoneNo',
            Value : patientPhoneNo,
        },
        {
            $Type : 'UI.DataField',
            Value : patientId,
            Label : 'patientId',
        },
    ],
    UI.FieldGroup #visit : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.patientId,
                Label : 'patientId',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.totalCost,
                Label : 'totalCost',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.VisitedOn,
                Label : 'VisitedOn',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.visitId,
                Label : 'visitId',
            },
        ],
    },
    UI.FieldGroup #visit1 : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.patientId,
                Label : 'patientId',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.patientStatus,
                Label : 'patientStatus',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.totalCost,
                Label : 'totalCost',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.visitedOn,
                Label : 'visitedOn',
            },
            {
                $Type : 'UI.DataField',
                Value : patienttovisit.visitId,
                Label : 'visitId',
            },
        ],
    },
);

annotate service.visit with @(
    UI.LineItem #visit : [
        {
            $Type : 'UI.DataField',
            Value : totalCost,
            Label : 'totalCost',
        },
        {
            $Type : 'UI.DataField',
            Value : patientId,
            Label : 'patientId',
        },
        {
            $Type : 'UI.DataField',
            Value : visitId,
            Label : 'visitId',
        },
        {
            $Type : 'UI.DataField',
            Value : visitedOn,
            Label : 'visitedOn',
        },
        {
            $Type : 'UI.DataField',
            Value : patientStatus,
            Label : 'patientStatus',
        },
    ],
    UI.LineItem #visit1 : [
        {
            $Type : 'UI.DataField',
            Value : patientId,
            Label : 'patientId',
        },
        {
            $Type : 'UI.DataField',
            Value : patientStatus,
            Label : 'patientStatus',
        },
        {
            $Type : 'UI.DataField',
            Value : totalCost,
            Label : 'totalCost',
        },
        {
            $Type : 'UI.DataField',
            Value : visitId,
            Label : 'visitId',
        },
        {
            $Type : 'UI.DataField',
            Value : visitedOn,
            Label : 'visitedOn',
        },
    ],
);


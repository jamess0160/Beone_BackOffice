export namespace Database {

    export enum GroupTypes {
        "Root" = 1,
        "White Collar" = 2,
        "Manager" = 3,
        "Blue Collar" = 4,
    }

    export interface Users {
        IdUser: number
        IdCompany: number
        IdAddress: number
        Name: string
        Login: string
        TagNumber: string
        Mail: string
        Pass: string
        Token: string
        JobDescription: string
        Phone: string
        ProjectEnrolment: string
        DecisionAccount: 1 | 0
        LastLogin: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface UserGroupTypes {
        IdUserGroupType: number
        IdCompany: number
        Name: string
        Active: 1 | 0,
        IdUserChange: number
        LastChange: string
    }

    export interface UserGroupNames {
        IdUserGroupName: number
        IdCompany: number
        IdUserGroupType: number
        Name: string
        FullAccess: 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface UserInGroups {
        IdUserInGroup: number
        IdCompany: number
        IdUser: number
        IdUserGroupName: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Modules {
        IdModule: number
        IdCompany: number
        Name: string
        InUse: 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Paths {
        IdPath: number
        IdCompany: number
        IdModule: number
        PathType: number
        Name: string
        URL: string
        InternalCode: number
        Icon: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Accesses {
        idAccess: number
        IdCompany: number
        IdUserGroupName: number
        IdUser: number
        IdPath: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Companys {
        IdCompany: number
        Name: string
        Alias: string
        CNPJ: string
        URL: string
        IdAddress: number
        TotalUser: number
        TotalResource: number
        DueDate: string
        GatewayUser: string
        GatewayPass: string
        IdOwnerCompany: number
        Partner: 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Addresses {
        IdAddress: number
        IdCompany: number
        Street: string
        Number: number
        Comp: string
        Disctric: string
        City: string
        State: string
        Country: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Resources {
        IdResource: number
        IdCompany: number
        IdDevice: number
        IdResourceGroup: number
        IdResourceProductionOrderType: number
        Name: string
        ERPCode: string
        IdResourceType: number
        HourlyCost: number
        DataImputType: number
        ProductionOrderImput: number
        MultipleProductionOrder: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ResourceTypes {
        IdResourceType: number
        IdCompany: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface CommunicationTypes {
        IdCommunicationType: number
        IdCompany: number
        Name: string
        DeviceIdPosition: string
        stringPosition: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface DeviceParams {
        IdDeviceParam: number
        IdCompany: number
        IdResource: number
        IdDevice: number
        IdDeviceParamType: number
        JSONName: string
        BusinessName: string
        DataType: number
        Color: string
        Icon: string
        CollectData: 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Tiles {
        IdTile: number
        IdCompany: number
        IdResource: number
        IdTileConfigType: number
        Position: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TileConfigTypes {
        IdTileConfigType: number
        IdCompany: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TileConfigLabels {
        IdTileConfigLabel: number
        IdCompany: number
        IdTileConfigType: number
        Description: string
        Position: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TileConfigParams {
        IdTileConfigParam: number
        IdCompany: number
        IdTileConfigType: number
        Description: string
        Position: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Logs {
        IdLog: number
        IdCompany: number
        IdUser: number
        EventDate: string
        Table: string
        Key: string
        Field: string
        Description: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Devices {
        IdDevice: number
        IdCompany: number
        IdCommunicationType: number
        DeviceID: string
        DeviceIP: string
        DevicePort: number
        LastDataReceived: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface CollectData {
        IdCollectData: number
        IdCompany: number
        IdDeviceParam: number
        IdDevice: number
        IdResource: number
        IdPack: number
        EventDate: string
        ValueInt: number
        ValueChar: string
        ValueFloat: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ParamTypes {
        IdDeviceParamType: number
        IdCompany: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ParamsDictionary {
        IdDeviceParamDictionary: number
        IdCompany: number
        IdDeviceParam: number
        CollectData: number
        Presentation: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TileLabels {
        IdTileLabel: number
        IdCompany: number
        IdTile: number
        IdTileConfigLabel: number
        Value: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TileParams {
        IdTileParam: number
        IdCompany: number
        IdTile: number
        IdTileConfigParam: number
        IdDeviceParam: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface SystemParams {
        IdSystemParam: number
        IdCompany: number
        IdDeviceParam: number
        Description: string
        Type: number
        ValueType: number
        ValueInt: number
        ValueChar: string
        float: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TagRegisters {
        IdTagRegister: number
        IdCompany: number
        IdUserGroupName: number
        IdUser: number
        Name: string
        Type: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TagRelations {
        IdTagRelations: number
        IdCompany: number
        IdTagRegister: number
        IdDevice: number
        IdResource: number
        IdTile: number
        IdDeviceParam: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ParamFormats {
        IdDeviceParamFormat: number
        IdCompany: number
        IdDeviceParam: number
        ValueType: number
        ValueBegin: string
        ValueEnd: string
        Color: string
        Icon: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Printers {
        IdPrinter: number
        IdCompany: number
        Name: string
        IdPrinterLanguage: number
        IP: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface PrinterLanguages {
        IdPrinterLanguage: number
        IdCompany: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Plants {
        IdPlant: number
        IdCompany: number
        IdAddress: number
        Name: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Warehouses {
        IdWarehouse: number
        IdCompany: number
        IdPlant: number
        Name: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface StockAddressGroups {
        IdStockAddressGroup: number
        IdCompany: number
        IdWarehouse: number
        Name: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface StockAddresses {
        IdStockAddress: number
        IdCompany: number
        IdStockAddressGroup: number
        Name: string
        ERPCode: string
        Full: 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Batches {
        IdBatch: number
        IdCompany: number
        IdItem: number
        IdProductionOrderItem: number
        ERPCode: string
        Unit: string
        Quantity: number
        Quality: number
        DataCreate: string
        Status: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface HandlingUnitsBatches {
        IdHandlingUnitsBatch: number
        IdCompany: number
        IdBatch: number
        IdHandlingUnit: number
        ERPCode: string
        Quantity: number
        DataCreate: string
        Status: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface HandlingUnits {
        IdHandlingUnit: number
        IdCompany: number
        IdStockAddress: number
        ERPCode: string
        DateCreate: string
        Weight: number
        Status: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface HUMovingBatchesLogs {
        IdHUMobvingBatchesLog: number
        IdCompany: number
        IdMovingBatch: number
        DateEvent: string
        MovingType: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Transports {
        IdTranport: number
        IdCompany: number
        IdTransportPartner: number
        IdAddress: number
        Plate: string
        DateEvent: string
        LoadWheigt: number
        Status: number
        DestinationType: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TransportPartners {
        IdTransportPartner: number
        IdCompany: number
        Name: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface TransportLoads {
        IdTranportLoad: number
        IdCompany: number
        IdTransport: number
        IdHandlingUnit: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ProductionOrders {
        IdProductionOrder: number
        IdCompany: number
        IdCalendary: number
        IdUserStart: number
        IdUserEnd: number
        IdResourceExec: number
        IdResourcePlanning: number
        IdResourceGroupPlanning: number
        IdProductionOrderStatusType: number
        ERPCode: string
        Sequence: number
        ExecDateStart: string
        ExecDateEnd: string
        TotalExecTime: number
        ValidExecTime: number
        ResourceCountStart: number
        ResourceCountend: number
        PlanningDateBegin: string
        PlanningDateEnd: string
        TotalPlanningTime: number
        CreateDate: string
        CreateIdUser: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ProductionOrdersItems {
        IdProductionOrderItem: number
        IdCompany: number
        IdProductionOrder: number
        IdItem: number
        IdResourceExec: number
        IdResourcePlanning: number
        IdResourceGroupPlanning: number
        IdCalendary: number
        IdUserStart: number
        IdUserEnd: number
        IdProductionOrderStatusType: number
        ERPCode: string
        ERPIdRoute: string
        Sequence: number
        Unit: string
        Quantity: number
        QuantityScrap: number
        CicleQuantity: number
        BaseResourceCount: number
        AskQuantity: number
        ExecDateStart: string
        ExecDateEnd: string
        TotalExecTime: number
        ValidExecTime: number
        CreateDate: string
        InProduction: 1 | 0
        TotalPlanningTime: number
        PlanningDateBegin: string
        PlanningDateEnd: string
        CicleTime: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ProductionOrdersItemStatus {
        IdProductionOrdersItemStatus: number
        IdCompany: number
        IdProductionOrder: number
        IdProductionOrderItem: number
        IdProductionOrderStatusType: number
        EventDateStart: string
        EventDateEnd: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ProductionOrderStatusTypes {
        IdProductionOrderStatusType: number
        IdCompany: number
        Name: string
        RegisterTrace: 1 | 0
        DiscountValidTime: 1 | 0
        UsedInOrders: 1 | 0
        Color: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Items {
        IdItem: number
        IdCompany: number
        ERPCode: string
        Name: string
        Weight: number
        ValidTime: number
        StandardCicleTime: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ItemRoutes {
        IdItemRoute: number
        IdCompany: number
        IdItem: number
        IdResource: number
        OperationCode: string
        RouteCode: string
        ValidTime: number
        CicleTime: number
        Multiplier: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface StopReasons {
        IdStopReason: number
        IdCompany: number
        Name: string
        HaveDetailReason: number
        Scheduled: number
        DiscountValidTime: number
        Color: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface StopReasonDetails {
        IdStopReasonDetail: number
        IdCompany: number
        IdStopReason: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ResourceStops {
        IdResourceStop: number
        IdCompany: number
        IdResourceStopFather: number
        IdResource: number
        IdStopReason: number
        IdStopReasonDetail: number
        IdProductionOrder: number
        IdProductionOrderItem: number
        IdCalendary: number
        IdUserRegister: number
        EventBeginDate: string
        EventEndDate: string
        TotalEventTime: number
        ValidEventTime: number
        DateRegister: string
        Description: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ResourceGroups {
        IdResourceGroup: number
        IdCompany: number
        IdResourceGroupFather: number
        IdPlant: number
        IdWarehouse: number
        Name: string
        ERPCode: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ResourceProductionOrderTypes {
        IdResourceProductionOrderType: number
        IdCompany: number
        Name: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface ResourceIndicators {
        idResourceIndicator: number
        IdCompany: number
        IdResource: number
        OEE: number
        Disponibility: number
        Performance: number
        Quality: number
        OEEGoal: number
        DisponibilityGoal: number
        PerformanceGoal: number
        QualityGoal: number
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Shifts {
        IdShift: number
        IdCompany: number
        Description: string
        Shiftbegin: string
        ShiftEnd: string
        Color: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface Calendarys {
        IdCalendary: number
        IdCompany: number
        IdShift: number
        DateStart: string
        DateEnd: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface PasswordRecoverys {
        IdPasswordRecovery: number
        IdCompany: number
        IdUserAsk: number
        DateEventAsk: string
        Approved: 1 | 0
        IdUserApproved: number
        DateEventApproved: string
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }

    export interface UserGroups {
        IdUserGroup: number
        IdUserGroupType: number
        IdCompany: number
        Name: string
        Active: 1 | 0
    }
    
    export interface PermissionItems {
        IdPermissionItem: number
        IdPermissionItemParent: number
        Name: string
        Type: string
        Key: string
        SystemActive: boolean | 1 | 0
        IdUserChange: number
        LastChange: string
        Active: 1 | 0
    }
}
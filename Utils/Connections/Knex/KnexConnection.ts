import { Database } from "root/Utils/Database"
import { appKnex } from "./AppKnex"

export const KnexConnection = appKnex({
    client: process.env.DB_CLIENT,
    connection: {
        host: process.env.DB_HOST,
        user: process.env.DB_LOGIN,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_SCHEMA,
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : undefined
    },
})

export type KnexConnectionType = typeof KnexConnection

export interface DBTypes {
    Users: Database.Users
    UserGroupTypes: Database.UserGroupTypes
    UserGroupNames: Database.UserGroupNames
    UserInGroups: Database.UserInGroups
    Modules: Database.Modules
    Paths: Database.Paths
    Accesses: Database.Accesses
    Companys: Database.Companys
    Addresses: Database.Addresses
    Resources: Database.Resources
    ResourceTypes: Database.ResourceTypes
    CommunicationTypes: Database.CommunicationTypes
    DeviceParams: Database.DeviceParams
    Tiles: Database.Tiles
    TileConfigTypes: Database.TileConfigTypes
    TileConfigLabels: Database.TileConfigLabels
    TileConfigParams: Database.TileConfigParams
    Logs: Database.Logs
    Devices: Database.Devices
    CollectData: Database.CollectData
    ParamTypes: Database.ParamTypes
    ParamsDictionary: Database.ParamsDictionary
    TileLabels: Database.TileLabels
    TileParams: Database.TileParams
    SystemParams: Database.SystemParams
    TagRegisters: Database.TagRegisters
    TagRelations: Database.TagRelations
    ParamFormats: Database.ParamFormats
    Printers: Database.Printers
    PrinterLanguages: Database.PrinterLanguages
    Plants: Database.Plants
    Warehouses: Database.Warehouses
    StockAddressGroups: Database.StockAddressGroups
    StockAddresses: Database.StockAddresses
    Batches: Database.Batches
    HandlingUnitsBatches: Database.HandlingUnitsBatches
    HandlingUnits: Database.HandlingUnits
    HUMovingBatchesLogs: Database.HUMovingBatchesLogs
    Transports: Database.Transports
    TransportPartners: Database.TransportPartners
    TransportLoads: Database.TransportLoads
    ProductionOrders: Database.ProductionOrders
    ProductionOrdersItems: Database.ProductionOrdersItems
    ProductionOrdersItemStatus: Database.ProductionOrdersItemStatus
    ProductionOrderStatusTypes: Database.ProductionOrderStatusTypes
    Items: Database.Items
    ItemRoutes: Database.ItemRoutes
    StopReasons: Database.StopReasons
    StopReasonDetails: Database.StopReasonDetails
    ResourceStops: Database.ResourceStops
    ResourceGroups: Database.ResourceGroups
    ResourceProductionOrderTypes: Database.ResourceProductionOrderTypes
    ResourceIndicators: Database.ResourceIndicators
    Shifts: Database.Shifts
    Calendarys: Database.Calendarys
    PasswordRecoverys: Database.PasswordRecoverys
}
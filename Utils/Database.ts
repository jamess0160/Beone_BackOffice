export namespace Database {

    export interface Users {
        IdUser: number
        Name: string
        Login: string
        Password: string
        Cellphone: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface UserGroups {
        IdUserGroup: number
        Description: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface UsersXUserGroups {
        IdUserXUserGroup: number
        IdUserGroup: number
        IdUser: number
        CreatedDate: string
    }

    export interface Subscriptions {
        IdSubscription: number
        IdUser: number
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Categories {
        IdCategory: number
        Description: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Authors {
        IdAuthor: number
        Name: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Books {
        IdBook: number
        IdCategory: number
        IdAuthor: number
        Title: string
        Reserved: boolean
        CreatedDate: string
        UpdatedDate: string
    }

    export interface BookBorrows {
        IdBookBorrow: number
        IdBook: number
        IdUser: number
        BorrowDate: string
        ExpectedReturnDate: string
        ReturnDate: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface PaidFines {
        IdPaidFine: number
        IdBookBorrow: number
        PaidDate: string
        FineValue: number
        CreatedDate: string
        UpdatedDate: string
    }
}
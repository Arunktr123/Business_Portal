import { Business } from "./business.model"

export interface Category {
    id?:number
    name:string
    description:string
    businesses:[Business]
}

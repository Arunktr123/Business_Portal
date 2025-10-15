import { Business } from "./business.model"

export interface Location {
    id?:number
    latidude:number
    longitude:number
    business:Business
    
}

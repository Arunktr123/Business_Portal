import { Address } from "./address.model"
import { Category } from "./category.model"

export interface Business {
    id?:number
    name:string
    discription:string
    category:Category
    address:Address

}

import { TEXTS} from "../keys/textsKey"

export const t =(key)=>{
    const lang=localStorage.getItem("lang") ||"en";
    return TEXTS[lang]?.[key] || TEXTS.en[key] || key;


}
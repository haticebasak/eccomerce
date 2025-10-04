import { atom } from "jotai";
import { atomWithStorage } from 'jotai/utils'

export const sessionAtom =atomWithStorage("session","");//sessionAtom, Oturum bilgisini depolamak ve sayfa yenilendiğinde bu bilgiyi korumak için kullanılır.
export const basketCountAtom = atom(0) //basketCountAtom, Sepetteki ürün sayısını takip etmek için kullanılır, ancak tarayıcı kapandığında veya sayfa yenilendiğinde sıfırlanır.
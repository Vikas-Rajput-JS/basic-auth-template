import { create } from 'zustand'
import {persist} from "zustand/middleware"
interface StoreState {
  user: any;
  setUser: (data: any) => void;
  logout:()=>void;
}
export const useStore = create<StoreState>()(
    persist(
        (set)=>({
            user:null,
            setUser:(data:any)=>set({user:data}),
            logout:()=>{
                set({user:null})
                localStorage.clear()
                window.location.href = '/auth/login'
            }
        }),
        {
            name:"user-storage"
        }
    )
)
import { createAsyncThunk,createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const PRODUCT_API="https://fakestoreapi.com/products";

export const getProducts=createAsyncThunk(
    "products/getProducts",
    async(_,thunkAPI)=>{
        try {
            const response=await axios.get(PRODUCT_API)
            return response.data
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)
const productSlice=createSlice({
    name:"products",
    initialState:{
        items:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(getProducts.pending,(state)=>{
           state.loading=true;
           state.error=null;
        })
        .addCase(getProducts.fulfilled,(state,action)=>{
            state.loading=false;
            state.items=action.payload;
        })
        .addCase(getProducts.rejected,(state,action)=>{
            state.loading=false;
            state.items=action.payload;
        })
    }
})
export default productSlice.reducer
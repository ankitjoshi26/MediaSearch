import { createSlice } from "@reduxjs/toolkit";

// Initial state → what data you store
// Reducers → functions that update that data
// Actions → automatically generated functions to trigger reducers

const searchSlice = createSlice({
    name:'search',
    initialState:{
        query: '',
        activeTab: 'photos',
        results: [],
        loading: false,
        error:null
    },
    reducers:{
        setQuery(state,action){
            state.query = action.payload;
        },
        setActiveTab(state,action){
            state.activeTab = action.payload;
        },
        setResults(state,action){
            state.results = action.payload;
            state.loading = false;
        },
        setLoading(state){
            state.loading = true;
            state.error = null
        },
        setErrors(state,action){
            state.error = action.payload;
            state.loading = false;
        },
        clearResults(state){
            state.results = []
        }
    }
})


export const {setQuery,setActiveTab,setResults,setLoading,setErrors, clearResults} = searchSlice.actions;
export default searchSlice.reducer;
import { useDispatch, useSelector } from 'react-redux';
import {fetchPhotos, fetchVideos} from '../api/mediaApi'
import { setQuery, setLoading, setErrors, setResults } from '../redux/features/searchSlice';
import {useEffect } from 'react';
import ResultCard from './ResultCard';

const ResultGrid = () => {

    const dispatch = useDispatch()
    
    const {query, activeTab, results, loading, error} = useSelector((store) => store.search)


    useEffect(() => {
        if (!query.trim()) return;

        const getData = async () => {
            try{
                dispatch(setLoading())
                let data;
                if(activeTab === 'photos'){
                    let response = await fetchPhotos(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small, 
                        src: item.urls.full,
                        url: item.links.html
                    })) 
            }
            if(activeTab === 'videos'){
                let response = await fetchVideos(query)
                data = response.videos.map((item)=> ({
                    id: item.id,
                    type: 'video',
                    title: item.user.name,
                    thumbnail: item.image,
                    src: item.video_files[0].link,
                    url: item.url
                }))
            }
            dispatch(setResults(data))
            }catch(err){
                dispatch(setErrors(err.message))
            }
        }
        getData()
    },[query,activeTab,dispatch])

    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading...</h1>

  return (
    <div className="flex h-[80%] flex-wrap gap-3 md:gap-5 overflow-auto px-3 rounded">
    {results.map((item, idx) => {
      return (
        <div 
          key={idx}
          className="w-[calc(50%-6px)] sm:w-[220px] md:w-[280px]"
        >
          <ResultCard item={item}/>
        </div>
      )
    })}
  </div>
  );
}

export default ResultGrid;

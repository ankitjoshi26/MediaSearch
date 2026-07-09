import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CollectionCard from '../componenets/CollectionCard';
import { clearCollection } from '../redux/features/collectionSlice';

const CollectionPage = () => {

  const collection = useSelector((state) => state.collection.items);

  const dispatch = useDispatch();

  const clearAllCollection = () => {
    dispatch(clearCollection());
  }

  return (
    <div className="overflow-auto px-3 rounded py-4 bg-(--c1)">
      
      {collection.length > 0 ? 
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-medium px-3">
            Your Collection
          </h2>

          <button
            onClick={clearAllCollection}
            className="bg-red-600 px-3 md:px-5 py-2 text-sm md:text-base font-medium rounded active:scale-95 transition"
          >
            Clear Collection
          </button>
        </div>
        :
        <h2 className="text-2xl font-medium text-center">
          Your collection is empty
        </h2>
      }


      <div className="flex h-full flex-wrap gap-3 md:gap-5 mt-2">

        {collection.map((item, idx) => {
          return (
            <div 
              key={idx}
              className="w-[calc(50%-6px)] sm:w-[220px] md:w-[280px]"
            >
              <CollectionCard item={item}/>
            </div>
          )
        })}

      </div>

    </div>
  );
}

export default CollectionPage;
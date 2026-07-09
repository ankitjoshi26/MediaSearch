import React from 'react';
import { useDispatch } from 'react-redux';
import { removeCollection } from '../redux/features/collectionSlice';

const CollectionCard = ({ item }) => {

  const dispatch = useDispatch();

  const removeFromCollection = () => {
    dispatch(removeCollection(item.id));
  }

  return (
    <div className="w-full bg-white h-60 md:h-80 rounded relative overflow-hidden">
      <a 
        className="h-full" 
        target="_blank" 
        href={item.url}
      >
        {item.type === 'photo' && (
          <img 
            className="h-full w-full object-cover object-full" 
            src={item.src}
          />
        )}

        {item.type === 'video' && (
          <video 
            className="h-full w-full object-cover object-full" 
            autoPlay 
            loop 
            muted 
            src={item.src}
          />
        )}
      </a>

      <div 
        id="bottom" 
        className="w-full py-4 md:py-6 px-3 absolute bottom-0 text-white flex justify-between items-center gap-2"
      >
        <h2 className="text-sm md:text-lg font-semibold capitalize h-12 md:h-14 overflow-hidden">
          {item.title}
        </h2>

        <button
          onClick={removeFromCollection}
          className="bg-indigo-600 text-white rounded px-2 md:px-3 py-1 text-sm md:text-base font-medium cursor-pointer active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CollectionCard;
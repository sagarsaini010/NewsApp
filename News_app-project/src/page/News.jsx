import React, { useEffect } from 'react'
import Wrapper from '../components/Wrapper'
import { useNewsContext } from '../context/NewsContext'
import Loader from '../components/Loader';

const News = ({className}) => {
  const {news, setNews, fetchNews, loading} = useNewsContext();
  console.log(news)
  useEffect(()=>{
    (async()=>{
    const data = await fetchNews();
    setNews(data.articles)
    })()
    
  }, [])
  if(loading) return <Loader className={'m-auto py-[10rem] w-fit'}/>
  return (
    <Wrapper>
    <div className={`px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5  gap-4 ${className}`}>
      {news.map((newsDetails, index)=>{
        if(!newsDetails.urlToImage) return null;
       return    <NewsCard key={index} details={newsDetails} />
      })}

</div>
    </Wrapper>
  )
}

const NewsCard = ({details}) =>{
    return(
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
    className='aspect-video w-full '
      src={details.urlToImage}
      alt="daily-news"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title line-clamp-2">{details.title}</h2>
    <p>{details.
publishedAt.toString()}</p>
    <p className='line-clamp-3'>{details.description}</p>
    <div className="card-actions justify-end">
      <button onClick={()=>{window.open(details.url)}} className="mt-4 badge badge-outline">Read more</button>
    </div>
  </div>
</div>
    )
}
export default News
import React from 'react'
import Wrapper from './Wrapper'
import { useNewsContext } from '../context/NewsContext'

const Category = ({className}) => {
  const categorys =  ["Business","Entertainment","General","Health","Science","Sports","Technology"]
  const {setNews,fetchNews} = useNewsContext();
  const handelClick = async(e)=>{
    const cat = e.target.value
     const data = await fetchNews(`/everything/?q=${cat}`)

     setNews(data.articles)
  }
  return (
    <div className={`${className}`}>
    <Wrapper>
        <div className={`scrollbar-none sticky px-4 m-auto max-w-full w-fit flex gap-4 overflow-x-auto`}>
     {categorys.map((category)=>{
        return <button onClick={handelClick} value={category} key={category} className="btn btn-active btn-primary">{category}</button>
     })}</div>
    </Wrapper></div>
  )
}

export default Category
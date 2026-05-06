import React from 'react'
import { useState, useEffect } from 'react'
import myImage from './../../assets/WhatsApp Image 2026-05-07 at 12.20.17 AM.jpeg'
import {useLoaderData} from 'react-router-dom'

function Github() {

    const data = useLoaderData()

    //const [data, setData] = useState([])

    // useEffect(() => {
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //     .then(response => response.json())
    //     .then(data => {
    //         console.log(data)
    //         setData(data)
    //     })
    // }, [])

    return (
        <div className="text-center m-4 bg-gray-600 text-white p-4 text-2xl">
            Github followers: {data.followers} 
            <img src={myImage} alt="Git picture"
            width={300} />
            </div>
    )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch("https://api.github.com/users/Darshak514")
    return response.json();
}
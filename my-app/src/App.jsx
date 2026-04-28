import React, { useState } from 'react'
import reactLogo from ' ./assets/react.svg'
import viteLogo from ' /vite.svg'
import './App.css'

const initialStories =[
    {           
        title:"React",
        url:"https://reactjs.org/",
        author : "Jordan Walkel",
        num_comments: 3,
        points: 4,
        object_ID:0,
    },
    {
        title:"Redux",
        url:"https:redux.js.org/",
        author: "Dan Abramov , Andrew Clark",
        num_comments: 2,
        points: 5,
        object_ID:1,
    }
];
const App = () => {
    console.log('App renders');
    const [searchTerm, setSearchTerm]=useState('');
    const [stories, setStories] = React.useState(initialStories);
    const handleRemoveStory = (item) => {
        const newStories = stories.filter(
            (story) => item.objectID !== story.objectID
        );
        setStories(newStories);
    };
const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    };
const searchdStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
);

    return(
        <div>
            <h1> My Hacker Stories</h1>
            <InputwithLabel
                id="search"
                label="label"
                value={searchTerm}
                onInputChange={handleSearch}
            />
            <hr/>
            <list list={searchdStories} onRemoveItem={handleRemoveStory}/>
        </div>
    );

};

const Search = (props) => (
    <div>
        <label htmlFor="search">Search:</label>
        <input id="search" type="text" onChange={props.onSearch} />
    </div>
);
const List =(props)=>{
    console.log('List renders')
    return(
        <ul>
            {props.list.map((item) => (
                <Item key={item.objectID} item={item}/>
            ))}
        </ul>
);}
const Item=(props) => {
     console.log('Item renders')
     return(
        <li>
            <span>
                <a href={props.item.url}>{props.item.title}</a>
            </span>
            <span>{props.item.author}</span>
            <span>{props.item.num_comments}</span>
            <span>{props.item.points}</span>
        </li>
);}

const InputwithLabel = ({
    id,
    label,
    value,
    type = 'text',
    onInputChange
}) => (
    <>
    <label htmlFor={id}>{label}</label>
    &nbsp;
    <input
        id={id}
        type={type}
        value={value}
        onChange={onInputChange}
    />
    </>

);

export default App
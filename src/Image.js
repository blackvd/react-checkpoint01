function Image({image, name}) {
    return (
        <img src={image} alt={name + "image"}/>
    )
}

export default Image
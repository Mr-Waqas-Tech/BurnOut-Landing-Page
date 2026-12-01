import "./styles/GalleryComp.css"
const GalleryComp = () => {
  return (
     <>
    <div className="blog-section" id="imagegallery">
        <p>Stroy Through Images</p>
        <h1>Fitness Image Gallery</h1>
        <div className="flex-div">
            <div id="img-box">
<img src="https://preview.themewagon.com/burnout/img/photo-gallery-01.jpg" alt="" />                
<img src="https://preview.themewagon.com/burnout/img/photo-gallery-04.jpg" alt="" />            </div>
             <div id="img-box">
<img src="https://preview.themewagon.com/burnout/img/photo-gallery-02.jpg" alt="" />               
<img src="https://preview.themewagon.com/burnout/img/photo-gallery-05.jpg" alt="" />            </div>
             <div id="img-box">
                <img src="https://preview.themewagon.com/burnout/img/photo-gallery-03.jpg" alt="" />
<img src="https://preview.themewagon.com/burnout/img/photo-gallery-06.jpg" alt="" />            </div>
            
           

        </div>

    </div>
    
    </>
  )
}

export default GalleryComp
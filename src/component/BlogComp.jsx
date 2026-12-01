import "./styles/BlogComp.css"
const BlogComp = () => {
  return (
    <>
    <div className="blog-section" id="blog">
        <p>Get Tips and Tricks</p>
        <h1>Our Blog</h1>
        <div className="flex-div">
            <div id="img-box">
                <img src="https://preview.themewagon.com/burnout/img/blog-01.jpg" alt="" />
                <pre>Tips</pre>
                <h2>Calm mind brings inner strength</h2>
                <p>Our greatest happiness does not depend on the condition of life</p>

            </div>
             <div id="img-box">
<img src="https://preview.themewagon.com/burnout/img/blog-02.jpg" alt="" />
                <pre>Benefits</pre>
                <h2>Calm mind brings inner strength</h2>
                <p>Our greatest happiness does not depend on the condition of life</p>

            </div>
             <div id="img-box">
                <img src="https://preview.themewagon.com/burnout/img/blog-03.jpg" alt="" />
                <pre>Products</pre>
                <h2>Calm mind brings inner strength</h2>
                <p>Our greatest happiness does not depend on the condition of life</p>

            </div>
           

        </div>

    </div>
    
    </>
  )
}

export default BlogComp
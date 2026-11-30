import "./styles/FooterComp.css"
const FooterComp = () => {
  return (
    <>
    <footer>
        <div className="footer-links">
            <div className=" sec-link sec-link1">
                <ol>
                    <li><a href="">Home</a></li>
                    <li><a href="">Benefits</a></li>
                    <li><a href="">About</a></li>
                </ol>
            </div>
            <div className="sec-link sec-link2">
                  <ol>
                    <li><a href="">Blog</a></li>
                    <li><a href="">Image Gallery</a></li>
                    <li><a href="">Contact</a></li>
                </ol>
            </div>
            <div className="sec-link sec-link3">
                  <ol>
                    <li><a href="">Privacy Policy</a></li>
                    <li><a href="">Term and Services</a></li>
                    <li><a href="">About Burnout</a></li>
                </ol>
            </div>
            <div className="sec-link4">
                <h1>About our Blog</h1>
                <p>To enjoy good health, to bring true happiness to one's family, to bring peace to all, one must first discipline and control one's own mind. If a man can control his mind he can find the way to Enlightenment.</p>
            </div>

        </div>
        <hr />
        <div className="copyright">
        <p>©2026 mr-tect.com</p><p>Created with 🤍</p>

        </div>
    </footer>
    </>
  )
}

export default FooterComp
const mainMenu = `
        		        <section id="navbar">
        <nav class="navbar navbar-expand-lg">
            <div class="container">
                <a class="navbar-brand" href="index.html"><img src="images/logo.png" alt=""></a>
                <button class="navbar-toggler" type="button" data-toggle="collapse"
                    data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"><i class="fas fa-bars"></i></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav">

                        <li class="nav-item">
                            <a href="index.html">Home</a>
                        </li>

                        <li class="nav-item">
                            <a href="about.html">About</a>
                        </li>

                        <li class="nav-item">
                            <a href="service.html">Services</a>
                        </li>

                        <li class="nav-item">
                            <a href="applications.html"> Applications</a>
                        </li>

                        <li class="nav-item">
                            <span><a href="contact.html"> Contact</a></span>
                        </li>

                    </ul>

                </div>


            </div>
        </nav>
    </section>

`
document.getElementById('main-menu').innerHTML = mainMenu
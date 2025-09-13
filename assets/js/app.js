const cl = console.log;

setRating = vote_average =>{
	if(vote_average>=7){
		return "badge-success"
	}else if(vote_average>=5 && vote_average<7){
		return "badge-warning"
	}else{
		return "badge-danger"
	}
}

let result = "";

movies.forEach(movie =>{
	result += `<div class="col-md-4 col-sm-6 mb-3">
					<div class="card">
						<figure class="movieCards mb-0">
							<img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="">
							
							<figcaption>
							<div class="titleInfo">
								<div class="row">
									<div class="col-10">
										<h3>${movie.title}</h3>
									</div>
									<div class="col-2">
										<h4><span class="badge ${setRating(movie.vote_average)}">${movie.vote_average}</span></h4>
									</div>
								</div>
							</div>
							<div class="overview">
								<h5>${movie.title}</h5>
								<p>${movie.overview}</p>
							</div>
							</figcaption>
						</figure>
						
						
					</div>
				</div>`
}) 

document.getElementById("movieContainer").innerHTML = result;
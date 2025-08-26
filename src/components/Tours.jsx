import Card from "./Card";

function Tours({tours, removeTour}) {
    return(
        <div className="container">
            <div>
                <h2 className="title">Places To Visit</h2>
            </div>

            <div className="cards">
                {
                    tours.map((tour) => {
                        return <Card key={tour.id} {...tour} removeTour={removeTour}></Card>   //Whenever 'Map ()' function is used, keys should be passed.
                    })
                }
            </div>
        </div> 
    );
}

export default Tours;
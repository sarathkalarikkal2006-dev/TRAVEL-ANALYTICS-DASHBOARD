Papa.parse("/static/data/Travel_details_dataset.csv",{
    download:true,
    header:true,
    skipEmptyLines:true,

    complete:function(results){

        let data=results.data;

        document.getElementById("totalTrips").innerHTML=data.length;
        document.getElementById("travelers").innerHTML=data.length;

        let cost=0,days=0;
        let transport={},hotel={},destination={},duration={},month={};
        let budget={Low:0,Medium:0,High:0};

        let table="";

        data.forEach(r=>{

            let total=(parseFloat(r["Accommodation cost"])||0)+(parseFloat(r["Transportation cost"])||0);

            cost+=total;
            days+=parseFloat(r["Duration (days)"])||0;

            destination[r["Destination"]]=(destination[r["Destination"]]||0)+1;
            transport[r["Transportation type"]]=(transport[r["Transportation type"]]||0)+1;
            hotel[r["Accommodation type"]]=(hotel[r["Accommodation type"]]||0)+1;
            duration[r["Duration (days)"]]=(duration[r["Duration (days)"]]||0)+1;
            month[r["Start date"]]=(month[r["Start date"]]||0)+total;

            if(total<1000) budget.Low++;
            else if(total<3000) budget.Medium++;
            else budget.High++;

            table+=`
            <tr>
            <td>${r["Destination"]}</td>
            <td>${r["Transportation type"]}</td>
            <td>${r["Accommodation type"]}</td>
            <td>₹${total}</td>
            <td>${r["Duration (days)"]}</td>
            </tr>`;
        });

        document.getElementById("revenue").innerHTML="₹"+cost.toLocaleString();
        document.getElementById("avgDuration").innerHTML=(days/data.length).toFixed(1)+" Days";
        document.getElementById("travelTable").innerHTML=table;

        new Chart(destinationChart,{type:"bar",data:{labels:Object.keys(destination),datasets:[{label:"Trips",data:Object.values(destination)}]}});

        new Chart(transportChart,{type:"pie",data:{labels:Object.keys(transport),datasets:[{data:Object.values(transport)}]}});

        new Chart(hotelChart,{type:"doughnut",data:{labels:Object.keys(hotel),datasets:[{data:Object.values(hotel)}]}});

        new Chart(revenueChart,{type:"line",data:{labels:Object.keys(month),datasets:[{label:"Cost",data:Object.values(month)}]}});

        new Chart(durationChart,{type:"bar",data:{labels:Object.keys(duration),datasets:[{label:"Trips",data:Object.values(duration)}]}});

        new Chart(budgetChart,{type:"pie",data:{labels:Object.keys(budget),datasets:[{data:Object.values(budget)}]}});

    }
});
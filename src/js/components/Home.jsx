import React from "react";
import NavBar from "./NavBar";
import Clock from "./Clock";
import Counter from "./Counter";
import Card from "./Card";
import CounterTwo from "./CounterTwo";
import ClockTwo from "./ClockTwo";
import ControlledInputForm from "./ControlledInputForm";
import Modal from "./Modal";
import Todos from "./Todos";
let menu = [
		{label: "Home", url: "/home"},
		{label: "Contact Us", url: "/contact-us"},
		{label: "About Us", url: "/about-us"}
	]

const Home = () => {
	
	return (
		<div>
			{/* <NavBar /> */}
			<div>
				<NavBar items={menu} logo="http://assets.breatheco.de/apis/img/images.php?blob&random&cat=icon&tags=4geeks" />
			</div>
			<div>
				<Clock />
				<Counter />
			</div>
			<div className="my-3">
				<Card />
				<CounterTwo />
				<ClockTwo />
				<ControlledInputForm />
				<Modal />
			</div>
			<div>
				<Todos />
			</div>

			
		</div>
	)
};

export default Home;
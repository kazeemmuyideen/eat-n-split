import React, { useState } from "react"; // Import React core and the useState hook for state management

// Mock data for the initial state of the application
const initialFriends = [
  // Define a constant array to hold the starting list of friends
  {
    // Start of the first friend object
    id: 118836, // Unique numeric identifier for Clark
    name: "Clark", // The friend's display name
    image: "https://i.pravatar.cc/48?u=118836", // Avatar URL with a unique seed for consistency
    balance: -7, // Initial balance: negative means the user owes Clark 7€
  }, // End of first object
  {
    // Start of the second friend object
    id: 933372, // Unique numeric identifier for Sarah
    name: "Sarah", // The friend's display name
    image: "https://i.pravatar.cc/48?u=933372", // Avatar URL with a unique seed
    balance: 20, // Initial balance: positive means Sarah owes the user 20€
  }, // End of second object
  {
    // Start of the third friend object
    id: 499476, // Unique numeric identifier for Anthony
    name: "Anthony", // The friend's display name
    image: "https://i.pravatar.cc/48?u=499476", // Avatar URL with a unique seed
    balance: 0, // Initial balance: zero means the user and Anthony are even
  }, // End of third object
]; // End of initial friends array

// Reusable Button component to maintain consistent styling
function Button({ children, onClick }) {
  // Component accepting children (text/icons) and an optional click handler
  return (
    // Render block
    <button className="button" onClick={onClick}>
      {" "}
      {/* Apply global CSS class and attach click event */}
      {children} {/* Display the nested content passed to the component */}
    </button> // End of button element
  ); // End of render block
} // End of Button component

export default function App() {
  // Main application component exported as default
  // State for the list of friends
  const [friends, setFriends] = useState(initialFriends); // Initialize state with the mock data array
  // State to toggle the "Add Friend" form visibility
  const [showAddFriend, setShowAddFriend] = useState(false); // Boolean state to show/hide the addition form
  // State to track which friend is currently selected for bill splitting
  const [selectedFriend, setSelectedFriend] = useState(null); // Stores the friend object or null if none selected

  function handleShowAddFriend() {
    // Logic to toggle the sidebar form
    setShowAddFriend((show) => !show); // Invert the current boolean value of showAddFriend
    setSelectedFriend(null); // Deselect any friend when opening the add-friend form for focus
  } // End of toggle handler

  function handleAddFriend(friend) {
    // Logic to update the master list with a new friend
    setFriends((friends) => [...friends, friend]); // Use spread operator to create a new array with the new friend
    setShowAddFriend(false); // Close the "Add Friend" form automatically after submission
  } // End of add handler

  function handleSelection(friend) {
    // Logic to select or deselect a friend in the UI
    // If clicking the same friend, deselect them (null), otherwise select the new friend
    setSelectedFriend(
      (
        curSelectedFriend, // Functional update to handle rapid state changes correctly
      ) => (curSelectedFriend?.id === friend.id ? null : friend), // Ternary check: if already selected, clear it; else, set it
    ); // End of state update
    setShowAddFriend(false); // Ensure the "Add Friend" form is hidden when focusing on splitting a bill
  } // End of selection handler

  // Updates the friend's balance in the list after a bill is split
  function handleSplitBill(value) {
    // Logic to process the outcome of the split bill form
    if (!selectedFriend) return; // Safety check: do nothing if no friend is currently selected

    setFriends(
      (
        friends, // Update the main friends list state
      ) =>
        friends.map(
          (
            friend, // Iterate through all friends to find the one to update
          ) =>
            friend.id === selectedFriend.id // Check if the current iteration matches the selected friend's ID
              ? { ...friend, balance: friend.balance + value } // If match, return new object with updated balance
              : friend, // Otherwise, return the friend object unchanged
        ), // End of map function
    ); // End of setFriends

    setSelectedFriend(null); // Clear selection and hide the split bill form after a successful transaction
  } // End of split bill handler

  return (
    // Main App UI structure
    <div className="app">
      {" "}
      {/* Top-level container with flex styling */}
      <div className="sidebar">
        {" "}
        {/* Container for the friend list and add-friend functionality */}
        <FriendList // Component to render the list of friends
          friends={friends} // Pass the list of friends from state
          selectedFriend={selectedFriend} // Pass currently selected friend for highlighting
          onSelection={handleSelection} // Pass the selection handler function
        />{" "}
        {/* End of FriendList */}
        {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}{" "}
        {/* Conditional rendering: show form if true */}
        <Button onClick={handleShowAddFriend}>
          {" "}
          {/* Reusable button to toggle the form */}
          {showAddFriend ? "Close" : "Add friend"}{" "}
          {/* Label changes based on form visibility */}
        </Button>{" "}
        {/* End of toggle button */}
      </div>{" "}
      {/* End of sidebar */}
      {selectedFriend && ( // Conditional rendering: only show split form if a friend is selected
        <FormSplitBill // Component for calculating the expense split
          selectedFriend={selectedFriend} // Pass selected friend's data (name etc.)
          onSplitBill={handleSplitBill} // Pass the completion handler function
          key={selectedFriend.id} // Re-mount component when selection changes to reset internal form state
        /> // End of FormSplitBill
      )}{" "}
      {/* End of conditional logic */}
    </div> // End of main app div
  ); // End of render
} // End of App component

function FriendList({ friends, onSelection, selectedFriend }) {
  // Component for rendering the UL wrapper
  return (
    // Render block
    <ul>
      {" "}
      {/* HTML Unordered List */}
      {friends.map(
        (
          friend, // Map over the friends array to generate list items
        ) => (
          <Friend // Individual friend component
            key={friend.id} // React key for list rendering performance
            friend={friend} // Pass individual friend object
            selectedFriend={selectedFriend} // Pass selected friend state for styling
            onSelection={onSelection} // Pass selection handler
          /> // End of Friend component
        ),
      )}{" "}
      {/* End of map */}
    </ul> // End of UL
  ); // End of render
} // End of FriendList component

function Friend({ friend, onSelection, selectedFriend }) {
  // Component for an individual friend list item
  const isSelected = selectedFriend?.id === friend.id; // Helper constant to determine if this item is active
  return (
    // Render block
    <li className={isSelected ? "selected" : ""}>
      {" "}
      {/* Conditionally apply "selected" CSS class */}
      <img src={friend.image} alt={friend.name} />{" "}
      {/* Display friend's avatar */}
      <h3>{friend.name}</h3> {/* Display friend's name */}
      {friend.balance < 0 && ( // Conditional: Render if balance is negative
        <p className="red">
          {" "}
          {/* Styling for debt */}
          You owe {friend.name} {Math.abs(friend.balance)}€{" "}
          {/* Math.abs removes the minus sign for display */}
        </p> // End of debt message
      )}{" "}
      {/* End of conditional */}
      {friend.balance > 0 && ( // Conditional: Render if balance is positive
        <p className="green">
          {" "}
          {/* Styling for credit */}
          {friend.name} owes you {Math.abs(friend.balance)}€{" "}
          {/* Display amount friend owes */}
        </p> // End of credit message
      )}{" "}
      {/* End of conditional */}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}{" "}
      {/* Conditional: Render if zero */}
      <Button onClick={() => onSelection(friend)}>
        {" "}
        {/* Interaction button for selection */}
        {isSelected ? "Close" : "Select"}{" "}
        {/* Text changes depending on whether form is open */}
      </Button>{" "}
      {/* End of selection button */}
    </li> // End of LI
  ); // End of render
} // End of Friend component

function FormAddFriend({ onAddFriend }) {
  // Component for adding a new friend to the list
  const [name, setName] = useState(""); // Controlled input state for the name
  const [image, setImage] = useState("https://i.pravatar.cc/48"); // Controlled input state for avatar URL

  function handleSubmit(e) {
    // Handler for form submission
    e.preventDefault(); // Prevent the default browser page reload

    // Basic validation
    if (!name.trim() || !image) return; // Exit early if name or image fields are empty

    // Generate a unique ID for the new friend
    const id = crypto.randomUUID(); // Browser API to generate a unique string ID
    const newFriend = {
      // Construct a new friend object matching the schema
      id, // The generated ID
      name: name.trim(), // Sanitized name input
      image: `${image}?${id}`, // Append ID as query param to ensure unique avatar from pravatar
      balance: 0, // All new friends start with a zero balance
    }; // End of object construction

    onAddFriend(newFriend); // Call the parent function passed via props to update state

    setName(""); // Reset name input field
    setImage("https://i.pravatar.cc/48"); // Reset image input field to default
  } // End of handleSubmit

  return (
    // Render block
    <form className="form-add-friend" onSubmit={handleSubmit}>
      {" "}
      {/* Form container with submission handler */}
      <label>🧑‍🤝‍🧑 Friend name</label> {/* Label for name input */}
      <input // Controlled input for name
        type="text" // Input type
        value={name} // Value bound to state
        onChange={(e) => setName(e.target.value)} // Update state on every keystroke
      />{" "}
      {/* End of name input */}
      <label>🖼️ image URL</label> {/* Label for avatar URL */}
      <input // Controlled input for image
        type="text" // Input type
        value={image} // Value bound to state
        onChange={(e) => setImage(e.target.value)} // Update state on every keystroke
      />{" "}
      {/* End of image input */}
      <Button>Add</Button> {/* Submission button component */}
    </form> // End of form
  ); // End of render
} // End of FormAddFriend component

function FormSplitBill({ selectedFriend, onSplitBill }) {
  // Component for calculating and splitting the bill
  const [bill, setBill] = useState(""); // State for total bill amount
  const [paidByUser, setPaidByUser] = useState(""); // State for the amount the user paid
  // Derived state: calculate friend's share automatically
  const paidByFriend = bill ? bill - paidByUser : ""; // Calculate remaining amount; stays empty if no bill entered
  const [whoIsPaying, setWhoIsPaying] = useState("user"); // State to track who covered the initial full cost

  function handleSubmit(e) {
    // Handler for the bill split submission
    e.preventDefault(); // Prevent standard form reload behavior

    if (!bill || paidByUser === "") return; // Validation: ensure bill and user expense are provided

    // If user pays, balance is positive (friend owes user).
    // If friend pays, balance is negative (user owes friend).
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser); // Send final calculated delta to App state

    setBill(""); // Reset internal bill state
    setPaidByUser(""); // Reset internal user expense state
  } // End of handleSubmit

  return (
    // Render block
    <form className="form-split-bill" onSubmit={handleSubmit}>
      {" "}
      {/* Form with submission handler */}
      <h2>Split a bill with {selectedFriend.name}</h2>{" "}
      {/* Dynamic heading using selected friend's name */}
      <label>💰 Bill value</label> {/* Label for total bill */}
      <input // Controlled input for bill
        type="text" // Input type
        value={bill} // Bind to state
        onChange={
          (
            e, // Change handler
          ) => setBill(e.target.value === "" ? "" : Number(e.target.value)) // Convert string input to number or empty string
        } // End of onChange
      />{" "}
      {/* End of bill input */}
      <label>🤑 Your expense</label> {/* Label for user's share */}
      <input // Controlled input for user expense
        type="text" // Input type
        value={paidByUser} // Bind to state
        onChange={
          (
            e, // Logic-enhanced change handler
          ) =>
            setPaidByUser(
              // Set the state
              // Only cap the value if a bill has actually been entered
              bill && Number(e.target.value) > bill // Check if user tries to spend more than the total bill
                ? paidByUser // If higher than bill, revert to the previous valid value
                : Number(e.target.value), // If valid, update with the new number
            ) // End of setPaidByUser
        } // End of onChange
      />{" "}
      {/* End of expense input */}
      <label>🙋🏽‍♂️ {selectedFriend.name}'s owes you</label>{" "}
      {/* Label showing the friend's share */}
      <input type="text" disabled value={paidByFriend} />{" "}
      {/* Read-only input showing derived calculation */}
      <label>🤑 Who is paying the bill?</label> {/* Label for the dropdown */}
      <select // Selection menu to choose the payer
        value={whoIsPaying} // Bind selection to state
        onChange={(e) => setWhoIsPaying(e.target.value)} // Update state on change
      >
        {" "}
        {/* End of select tag */}
        <option value="user">You</option>{" "}
        {/* Option representing the user as the payer */}
        <option value="friend">{selectedFriend.name}</option>{" "}
        {/* Option representing the friend as payer */}
      </select>{" "}
      {/* End of dropdown */}
      <Button>Split bill</Button> {/* Submission button component */}
    </form> // End of form
  ); // End of render
} // End of FormSplitBill component

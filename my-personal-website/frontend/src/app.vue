/* Responsive Grid for Profile */
.profile-layout {
  display: flex;
  flex-direction: column; /* Mobile first */
  gap: 20px;
}

@media (min-width: 768px) {
  .profile-layout {
    flex-direction: row; /* Desktop side-by-side */
  }
}

nav {
  display: flex;
  flex-wrap: wrap; /* Prevents nav breaking on small screens */
  justify-content: center;
}
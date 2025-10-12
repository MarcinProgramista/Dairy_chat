import StyledParagraph from "../ui/StyledParagraph/StyledParagraph";
import StyledLink from "../ui/StyledLink/StyledLink";
import Books from "../../assets/books-svgrepo-com.png";
import Films from "../../assets/video-svgrepo-com.png";
import Notes from "../../assets/pen-nib-svgrepo-com.png";
import HomeIcon from "../../assets/home-1-svgrepo-com.png";
import LogoutIcon from "../../assets/logout-bracket-svgrepo-com.png";
import { getCategoryFromPath } from "../../utils/categoryUtils";
import StyledCategory from "../ui/StyledCategory/StyledCategory";
import ButtonIcon from "../ui/ButtonIcon/ButtonIcon";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { useContext, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthProvider";
import StyledCategories from "../ui/StyledCategories/StyledCategories";
import styled from "styled-components";
import axios from "axios";

const Home = () => {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [errMsg, setErrMsg] = useState("");

  // Bezpieczne pobranie user_id
  const user_id = auth?.id ? parseInt(JSON.parse(auth.id)) : null;

  const [categories, setCategories] = useState([]);
  const axiosPrivate = useAxiosPrivate();
  const location = useLocation();
  const categoryName = getCategoryFromPath(location.pathname);

  useEffect(() => {
    if (!user_id) return; // jeśli brak user_id, nie fetchujemy

    let isMounted = true;
    const controller = new AbortController();

    const getCategories = async () => {
      try {
        const response = await axiosPrivate.get(
          `/api/categories/user/${user_id}`,
          { signal: controller.signal }
        );
        if (isMounted) setCategories(response.data);
      } catch (err) {
        console.error(err);
        navigate("/login", { state: { from: location }, replace: true });
      }
    };

    getCategories();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [user_id]);

  const logout = () => {
    setAuth({});
    axios.delete(`http://localhost:3700/api/auth/logout`, {
      withCredentials: true,
    });
    navigate("/");
  };

  return (
    <>
      <StyledNavbar>
        <StyledParagraph>
          <StyledLink $category={categoryName} to="/home">
            {({ isActive }) => (
              <StyledParagraph>
                <ButtonIcon $icon={HomeIcon} $active={isActive} />
                <StyledCategory $category="Home" $active={isActive}>
                  Home
                </StyledCategory>
              </StyledParagraph>
            )}
          </StyledLink>
        </StyledParagraph>

        {categories?.length ? (
          <StyledCategories>
            {categories.map((category, i) => (
              <StyledParagraph key={i}>
                <StyledLink
                  to={`/home/notes/${category.id}/${category.category}`}
                  style={{ textDecoration: "none" }}
                >
                  {({ isActive }) => (
                    <StyledParagraph>
                      {category.category === "Books" && (
                        <ButtonIcon
                          $icon={Books}
                          $active={isActive}
                          $category={categoryName}
                        />
                      )}
                      {category.category === "Notes" && (
                        <ButtonIcon
                          $icon={Notes}
                          $active={isActive}
                          $category={categoryName}
                        />
                      )}
                      {category.category === "Films" && (
                        <ButtonIcon
                          $icon={Films}
                          $active={isActive}
                          $category={categoryName}
                        />
                      )}
                      <StyledCategory
                        $category={categoryName}
                        $active={isActive}
                      >
                        {category.category}
                      </StyledCategory>
                    </StyledParagraph>
                  )}
                </StyledLink>
              </StyledParagraph>
            ))}
          </StyledCategories>
        ) : (
          <p>No categories to display</p>
        )}

        <StyledParagraph>
          <StyledLink $category={categoryName} onClick={logout}>
            {({ isActive }) => (
              <StyledParagraph>
                <ButtonIcon $icon={LogoutIcon} $active={isActive} />
                <StyledCategory $category="Logout" $active={isActive}>
                  Log Out
                </StyledCategory>
              </StyledParagraph>
            )}
          </StyledLink>
        </StyledParagraph>
      </StyledNavbar>

      <Outlet context={user_id} />
    </>
  );
};

export default Home;

const StyledNavbar = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 1rem 2rem;
`;

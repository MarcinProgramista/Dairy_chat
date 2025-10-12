import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useParams } from "react-router-dom";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { CDate, getCategoryFromPath } from "../../utils/categoryUtils";
import StyledTitle from "../ui/StyledTitle/StyledTitle";
import Spinner from "../ui/Spinner/Spinner";
import axios from "../../api/axios";
import API_CONFIG from "../../config/api";
import WrapperNotesDetails from "../ui/WrapperNotesDetails/WrapperNotesDetails";
import InnerWrapperNotesDetails from "../ui/InnerWrapperNotesDetails/InnerWrapperNotesDetails";
import DateNotesDetails from "../ui/DateNotesDetails/DateNotesDetails";
import StyledAvatar from "../ui/StyledAvatar/StyledAvatar";
import StyledCommentNotes from "../ui/StyledCommentNotes/StyledCommentNotes";
import StyledNotesButton from "../ui/StyledNotesButton/StyledNotesButton";
import ButtonToggel from "../ui/Chatbot/ButtonToggel/ButtonToggel";
import SpanComent from "../ui/Chatbot/SpanComent/SpanComent";
import SpanClose from "../ui/Chatbot/SpanClose/SpanClose";
import ChatbotPopup from "../ui/Chatbot/ChatbotPopup/ChatbotPopup";
import ChatHeader from "../ui/Chatbot/ChatHeader/ChatHeader";
import HeaderInfo from "../ui/Chatbot/HeaderInfo/HeaderInfo";
import ChatbotIcon from "../ui/Chatbot/ChatbotIcon/ChatbotIcon";
import LogoText from "../ui/Chatbot/LogoText/LogoText";
import ButtonHeader from "../ui/Chatbot/ButtonHeader/ButtonHeader";
import ChatBody from "../ui/Chatbot/ChatBody/ChatBody";
import MessageRow from "../ui/Chatbot/MessageRow/MessageRow";
import Message from "../ui/Chatbot/Message/Message";
import ChatMessage from "../ui/Chatbot/ChatMessage/ChatMessage";
import ChatFooter from "../ui/Chatbot/ChatFooter/ChatFooter";
import ChatForm from "../ui/Chatbot/ChatForm/ChatForm";

const DetailsNote = () => {
    const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const params = useParams();
  const categoryName = getCategoryFromPath(location.pathname);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchNote = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${API_CONFIG.ENDPOINTS.NOTES_DETAILS}/${params.id}`,
          { signal: controller.signal }
        );
        
        if (isMounted) {
          setNote(response.data);
        }
      } catch (err) {
        if (isMounted && !controller.signal.aborted) {
          setError("Failed to load note");
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchNote();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [params.id]);

  if (loading) return <Spinner />;
  if (error) return <div>Error: {error}</div>;
  if (!note) return <div>Note not found</div>;



  

  return (
    <>
      <WrapperNotesDetails $category={getCategoryFromPath(location.pathname)}>
        <InnerWrapperNotesDetails
          $category={getCategoryFromPath(location.pathname)}
        >
          <StyledTitle
            $datails
            $category={getCategoryFromPath(location.pathname)}
          >
            {note?.title}
          </StyledTitle>
          <DateNotesDetails>{CDate(note)}</DateNotesDetails>
        </InnerWrapperNotesDetails>
        <InnerWrapperNotesDetails $flex>
          <InnerWrapperNotesDetails $row>
            {getCategoryFromPath(location.pathname) === "Films" && (
              <StyledAvatar src={note?.link} />
            )}
            {getCategoryFromPath(location.pathname) === "Books" && (
              <StyledAvatar src={note?.link} />
            )}
            {getCategoryFromPath(location.pathname) !== "Films" &&
            getCategoryFromPath(location.pathname) !== "Books" ? (
              <StyledCommentNotes
                $category={getCategoryFromPath(location.pathname)}
              >
                {note?.content}
              </StyledCommentNotes>
            ) : (
              <StyledCommentNotes
                $category={getCategoryFromPath(location.pathname)}
              >
                {note?.content}
              </StyledCommentNotes>
              // <StyledComment>{note.content}</StyledComment> <h1>
            )}
          </InnerWrapperNotesDetails>
          <StyledNotesButton $category={getCategoryFromPath(location.pathname)}>
            <NavLink
              style={{ textDecoration: "none" }}
              to={`/home/notes/${params.category_id}/${getCategoryFromPath(
                location.pathname
              )}`}
            >
              go back
            </NavLink>
          </StyledNotesButton>
        </InnerWrapperNotesDetails>
      </WrapperNotesDetails>
     <ChatbotContainer note={note} categoryName={categoryName} />
    </>
  );
};

export default DetailsNote;

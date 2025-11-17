import {
    AccordUp,
    AccordDown,
    ArrowDown,
    Add,
    DarkArrowDown,
    DownArrow,
    DownArrowBlack,
    Close,
    DarkClose,
    Exclamation,
    DarkExclamation,
    BlueExclamation,
    Info,
    DarkInfo,
    BlueInfo,
    CircleCheck,
    DarkCircleCheck,
    Check,
    DarkCheck,
    ArrowRight,
    Dashboard,
    DarkDashboard,
    ActiveDashboard,
    Document,
    DarkDocument,
    ActiveDocument,
    Email,
    DarkEmail,
    ActiveEmail,
    User,
    DarkUser,
    ActiveUser,
    Folder,
    DarkFolder,
    ActiveFolder,
    Menu,
    DarkMenu,
    DarkDoubleArrow,
    DoubleArrow,
    Policy,
    ArrowLeft,
    DarkArrowLeft,
    BlueArrowRight,
    Plus,
    Shell,
    Protection,
    Deferred,
    Family,
    Exchange,
    PolicyMenu,
    CallWhite,
    CallNoBg,
    CallBlue,
    EmailBlue,
    EmailWhite,
    SmsBlue,
    SmsWhite,
    SmsNoBg,
    Sms,
    Search,
    Mobile,
    MobileBlue,
    MobileWhite,
    MobileOutline,
    Reminder,
    NewUser,
    Edit,
    EditPen,
    EditDisabled,
    EditIcon,
    Delete,
    Calendar,
    UserRounded,
    CrossSign,
    GradiantAddUser,
    GradiantCalendar,
    GradiantNotification,
    GradiantPeople,
    GradiantTh,
    GradiantUser,
    ActiveArrowRight,
    Filter,
    FilterBlue,
    FilterList,
    Searchwhite,
    GradiantAddEvent,
    GradiantEnvelope,
    GradiantMessage,
    GradiantCall,
    GradiantNotes,
    GradiantHistory,
    MeetingIcon,
    Meeting,
    Envelope,
    LmsIcon,
    GrayClose,
    Tips,
    ProfilePic,
    ProfilePicL,
    Daily,
    Prospect,
    Application,
    Currency,
    Camera,
    Gallery,
    Globe,
    Performance,
    Ranking,
    Reset,
    Statement,
    Trophy,
    Logout,
    Record,
    BestSubmit,
    GoodSubmit,
    BadSubmit,
    Bronze,
    Silver,
    Gold,
    President,
    Champion,
    Achievement,
    GreenCheck,
    EditPic,
    ConnectionErr,
    ShowIcon,
    HideIcon,
    Dash,
    SearchBlue,
    BlueClose,
    Activities,
    TeamRanking,
    CallNotReachable,
    CalendarFollowUp,
    CalendarNoBg,
    ProspectWalk,
    Calculator,
    Reference,
    FilterMobileIcon,
    DownArrowWithCircle,
    NoResultFound,
    Alert,
    Clock,
    ClockWhite,
    ClockRed,
    ErrorRed,
    BestActSubmit,
    GoodActSubmit,
    BadActSubmit,
    MssActive,
    WhiteClose,
    BlueArrowLeft,
    GreenCircleCheck
} from '../../assets/icons';
import { MetlifeLogo, WFMLogo } from '../../assets/images';

export default (name, isActive, isDarkMode) => {
    switch (name) {
        case 'wfmLogo':
            return WFMLogo;
        case 'logo':
            return MetlifeLogo;
        case 'arrow-up':
            return AccordUp;
        case 'arrow-down':
            return AccordDown;
        case 'add':
            return Add;
        case 'downArrow':
            return DownArrow;
        case 'down-arrow-black':
            return DownArrowBlack;
        case 'close':
            return DarkClose;
        case 'close-dark':
            return Close;
        case 'grayclose':
            return GrayClose;
        case 'exclamation':
            return isDarkMode ? DarkExclamation : Exclamation;
        case 'BlueExclamation':
            return BlueExclamation;
        case 'info':
            return isDarkMode ? DarkInfo : Info;
        case 'blue-info':
            return BlueInfo;
        case 'circle-check':
            return isDarkMode ? DarkCircleCheck : CircleCheck;
        case 'green-circle-check':
            return GreenCircleCheck; 
        case 'check':
            return isDarkMode ? Check : DarkCheck;
        case 'arrow-right':
            return ArrowRight;
        case 'dashboard':
            return isActive
                ? ActiveDashboard
                : isDarkMode
                ? DarkDashboard
                : Dashboard;
        case 'folder':
            return isActive ? ActiveFolder : isDarkMode ? DarkFolder : Folder;
        case 'user':
            return isActive ? ActiveUser : isDarkMode ? DarkUser : User;
        case 'document':
            return isActive
                ? ActiveDocument
                : isDarkMode
                ? DarkDocument
                : Document;
        case 'email':
            return isActive ? ActiveEmail : isDarkMode ? DarkEmail : Email;
        case 'menu':
            return isDarkMode ? DarkMenu : Menu;
        case 'double-arrow':
            return isDarkMode ? DarkDoubleArrow : DoubleArrow;
        case 'policy':
            return Policy;
        case 'arrow-left':
            return ArrowLeft;
        case 'dark-arrow-left':
            return DarkArrowLeft;
        case 'blue-arrow-left':
            return BlueArrowLeft;
        case 'blue-arrow-right':
            return BlueArrowRight;
        case 'down-arrow-with-circle':
            return DownArrowWithCircle;
        case 'plus':
            return Plus;
        case 'shell':
            return Shell;
        case 'family':
            return Family;
        case 'exchange':
            return Exchange;
        case 'protection':
            return Protection;
        case 'deferred':
            return Deferred;
        case 'policymenu':
            return PolicyMenu;
        case 'call-white':
            return CallWhite;
        case 'call-nobg':
            return CallNoBg;
        case 'call-blue':
            return CallBlue;
        case 'call-not-reachable':
            return CallNotReachable;
        case 'sms':
            return Sms;
        case 'sms-blue':
            return SmsBlue;
        case 'sms-white':
            return SmsWhite;
        case 'sms-noBg':
            return SmsNoBg;
        case 'phone':
            return Mobile;
        case 'phone-white':
            return MobileWhite;
        case 'phone-blue':
            return MobileBlue;
        case 'phone-outline':
            return MobileOutline;
        case 'email-white':
            return EmailWhite;
        case 'email-blue':
            return EmailBlue;
        case 'search':
            return Search;
        case 'searchblue':
            return SearchBlue;
        case 'reminder':
            return Reminder;
        case 'new-user':
            return NewUser;
        case 'edit':
            return Edit;
        case 'edit-pen':
            return EditPen;
        case 'edit-disabled':
            return EditDisabled;
        case 'edit-icon':
            return EditIcon;
        case 'delete':
            return Delete;
        case 'calendar':
            return Calendar;
        case 'calendar-no-bg':
            return CalendarNoBg;
        case 'calendar-follow-up':
            return CalendarFollowUp;
        case 'user-rounded':
            return UserRounded;
        case 'cross-sign':
            return CrossSign;
        case 'gradiant-add-user':
            return GradiantAddUser;
        case 'gradiant-user':
            return GradiantUser;
        case 'gradiant-notification':
            return GradiantNotification;
        case 'gradiant-th':
            return GradiantTh;
        case 'gradiant-people':
            return GradiantPeople;
        case 'gradiant-calendar':
            return GradiantCalendar;
        case 'active-arrow-right':
            return ActiveArrowRight;
        case 'filter':
            return Filter;
        case 'filter-blue':
            return FilterBlue;
        case 'filter-list':
            return FilterList;
        case 'filterMobileIcon':
            return FilterMobileIcon;
        case 'search-white':
            return Searchwhite;
        case 'gradiant-add-event':
            return GradiantAddEvent;
        case 'gradiant-envelope':
            return GradiantEnvelope;
        case 'gradiant-message':
            return GradiantMessage;
        case 'gradiant-call':
            return GradiantCall;
        case 'gradiant-notes':
            return GradiantNotes;
        case 'gradiant-history':
            return GradiantHistory;
        case 'meeting-icon':
            return MeetingIcon;
        case 'meeting':
            return Meeting;
        case 'envelope':
            return Envelope;
        case 'lms-icon':
            return LmsIcon;
        case 'tips':
            return Tips;
        case 'profile-pic':
            return ProfilePic;
        case 'profile-pic-large':
            return ProfilePicL;
        case 'daily':
            return Daily;
        case 'prospect':
            return Prospect;
        case 'prospect-walk':
            return ProspectWalk;
        case 'application':
            return Application;
        case 'currency':
            return Currency;
        case 'camera':
            return Camera;
        case 'calculator':
            return Calculator;
        case 'gallery':
            return Gallery;
        case 'globe':
            return Globe;
        case 'performance':
            return Performance;
        case 'ranking':
            return Ranking;
        case 'reference':
            return Reference;
        case 'reset':
            return Reset;
        case 'statement':
            return Statement;
        case 'trophy':
            return Trophy;
        case 'logout':
            return Logout;
        case 'record':
            return Record;
        case 'best-submit':
            return BestSubmit;
        case 'good-submit':
            return GoodSubmit;
        case 'bad-submit':
            return BadSubmit;
        case 'bronze':
            return Bronze;
        case 'silver':
            return Silver;
        case 'gold':
            return Gold;
        case 'president':
            return President;
        case 'champion':
            return Champion;
        case 'achievement':
            return Achievement;
        case 'green-check':
            return GreenCheck;
        case 'edit-pic':
            return EditPic;
        case 'connection-err':
            return ConnectionErr;
        case 'showIcon':
            return ShowIcon;
        case 'hideIcon':
            return HideIcon;
        case 'dashIcon':
            return Dash;
        case 'blue-close':
            return BlueClose;
        case 'white-close':
            return WhiteClose;
        case 'activities':
            return Activities;
        case 'team-ranking':
            return TeamRanking;
        case 'no-result-found':
            return NoResultFound;
        case 'alert':
            return Alert;
        case 'clock':
            return Clock;
        case 'clockWhite':
            return ClockWhite;
        case 'clockRed':
            return ClockRed;
        case 'error':
            return ErrorRed;
        case 'best-act-submit':
            return BestActSubmit;
        case 'good-act-submit':
            return GoodActSubmit;
        case 'bad-act-submit':
            return BadActSubmit;
        case 'mss-active':
            return MssActive;
        default:
            return undefined;
    }
};

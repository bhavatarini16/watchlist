import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Text "mo:core/Text";
import List "mo:core/List";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Migration "migration";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

// Apply upgrade migration logic with `with` clause
(with migration = Migration.run)
actor {
  public type Movie = {
    tmdbId : Text;
    title : Text;
    genre : Text;
    trailerUrl : Text;
  };

  public type UserData = {
    watchlist : List.List<Text>;
    favourites : List.List<Text>;
    recentlyWatched : List.List<(Text, Int)>;
  };

  public type UserProfile = {
    name : Text;
    avatarUrl : Text;
    bio : Text;
  };

  let movies = Map.empty<Text, Movie>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let users = Map.empty<Principal, UserData>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // System-level (admin only) movie management
  public shared ({ caller }) func addMovie(tmdbId : Text, title : Text, genre : Text, trailerUrl : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add movies");
    };
    let movie : Movie = {
      tmdbId;
      title;
      genre;
      trailerUrl;
    };
    movies.add(tmdbId, movie);
  };

  public query ({ caller }) func getMovie(tmdbId : Text) : async ?Movie {
    movies.get(tmdbId);
  };

  public query ({ caller }) func getMoviesByGenre(genre : Text) : async [Movie] {
    movies.values().toArray().filter<Movie>(
      func(movie : Movie) : Bool { movie.genre == genre }
    );
  };

  public query ({ caller }) func getTrendingMovies() : async [Movie] {
    movies.values().toArray();
  };

  // User profile management
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Watchlist, favourites, recently watched
  func getUserData(user : Principal) : UserData {
    switch (users.get(user)) {
      case (?userData) { userData };
      case (null) {
        let newUserData : UserData = {
          watchlist = List.empty<Text>();
          favourites = List.empty<Text>();
          recentlyWatched = List.empty<(Text, Int)>();
        };
        users.add(user, newUserData);
        newUserData;
      };
    };
  };

  func getUserDataReadOnly(user : Principal) : UserData {
    switch (users.get(user)) {
      case (?userData) { userData };
      case (null) {
        {
          watchlist = List.empty<Text>();
          favourites = List.empty<Text>();
          recentlyWatched = List.empty<(Text, Int)>();
        };
      };
    };
  };

  public shared ({ caller }) func addToWatchlist(tmdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage watchlist");
    };
    let userData = getUserData(caller);
    let updatedWatchlist = List.fromArray([tmdbId].concat(userData.watchlist.toArray()));
    let updatedUserData : UserData = {
      watchlist = updatedWatchlist;
      favourites = userData.favourites;
      recentlyWatched = userData.recentlyWatched;
    };
    users.add(caller, updatedUserData);
  };

  public shared ({ caller }) func removeFromWatchlist(tmdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage watchlist");
    };
    let userData = getUserData(caller);
    let updatedWatchlist = userData.watchlist.filter(
      func(id : Text) : Bool { id != tmdbId }
    );
    let updatedUserData : UserData = {
      watchlist = updatedWatchlist;
      favourites = userData.favourites;
      recentlyWatched = userData.recentlyWatched;
    };
    users.add(caller, updatedUserData);
  };

  public query ({ caller }) func getWatchlist() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access watchlist");
    };
    let userData = getUserDataReadOnly(caller);
    userData.watchlist.toArray();
  };

  public shared ({ caller }) func addToFavourites(tmdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage favourites");
    };
    let userData = getUserData(caller);
    let updatedFavourites = List.fromArray([tmdbId].concat(userData.favourites.toArray()));
    let updatedUserData : UserData = {
      watchlist = userData.watchlist;
      favourites = updatedFavourites;
      recentlyWatched = userData.recentlyWatched;
    };
    users.add(caller, updatedUserData);
  };

  public shared ({ caller }) func removeFromFavourites(tmdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage favourites");
    };
    let userData = getUserData(caller);
    let updatedFavourites = userData.favourites.filter(
      func(id : Text) : Bool { id != tmdbId }
    );
    let updatedUserData : UserData = {
      watchlist = userData.watchlist;
      favourites = updatedFavourites;
      recentlyWatched = userData.recentlyWatched;
    };
    users.add(caller, updatedUserData);
  };

  public query ({ caller }) func getFavourites() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access favourites");
    };
    let userData = getUserDataReadOnly(caller);
    userData.favourites.toArray();
  };

  public shared ({ caller }) func markAsWatched(tmdbId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark movies as watched");
    };
    let userData = getUserData(caller);
    let timestamp = Time.now();
    let updatedRecentlyWatched = List.fromArray([(tmdbId, timestamp)].concat(userData.recentlyWatched.toArray()));
    let updatedUserData : UserData = {
      watchlist = userData.watchlist;
      favourites = userData.favourites;
      recentlyWatched = updatedRecentlyWatched;
    };
    users.add(caller, updatedUserData);
  };

  public query ({ caller }) func getRecentlyWatched() : async [(Text, Int)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access recently watched");
    };
    let userData = getUserDataReadOnly(caller);
    userData.recentlyWatched.toArray();
  };
};

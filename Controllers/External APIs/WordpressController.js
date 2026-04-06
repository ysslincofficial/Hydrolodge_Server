const express = require("express");
const router = express.Router();


router.get("/HydroLodge/Wordpress/Categories", async (req, res) => {
  try {
    const localhostWordpress = req.app.locals.localhostWordpress;

    if (!localhostWordpress) {
      return res.status(500).json({
        message: "WordPress value has not been set.",
      });
    }

    const response = await fetch(
      `http://${localhostWordpress}/wp-json/wp/v2/categories?_fields=name,id`
    );

    if (!response.ok) {
      throw new Error(
        `WordPress API returned ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving something from WordPress.",
      error: error.message,
    });
  }
});


// GET /HydroLodge/Wordpress/Posts
// no expected parameters
// returns a list of Posts from WordPress
// contains a list of the the posts ids, titles, content, excerpts, categories, and dates
// title, content, and excerpt are all returned as rendered HTML strings, so they will need to be parsed on the client side before being displayed
router.get("/HydroLodge/Wordpress/Posts", async (req, res) => {
  try {
    const localhostWordpress = req.app.locals.localhostWordpress;

    if (!localhostWordpress) {
      return res.status(500).json({
        message: "WordPress value has not been set.",
      });
    }

    const response = await fetch(`http://${localhostWordpress}/wp-json/wp/v2/posts?_fields=id,categories,title,content,excerpt,date_gmt,modified_gmt`);


    if (!response.ok) {
      throw new Error(`WordPress API returned ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving Something from Wordpress.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/Wordpress/SearchByTitle/:Title
// expected parameters: string Title in URL path
// returns posts whose title/content match the search string
router.get("/HydroLodge/Wordpress/SearchByTitle/:Title", async (req, res) => {
  try {
    const localhostWordpress = req.app.locals.localhostWordpress;

    if (!localhostWordpress) {
      return res.status(500).json({
        message: "WordPress value has not been set.",
      });
    }

    const { Title } = req.params;

    if (!Title || Title.trim() === "") {
      return res.status(400).json({
        message: "A valid Title parameter is required.",
      });
    }

    const url = `http://${localhostWordpress}/wp-json/wp/v2/posts?search=${encodeURIComponent(
      Title
    )}&_fields=id,categories,title,content,excerpt,date_gmt,modified_gmt`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `WordPress API returned ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error searching posts by title.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/Wordpress/ByCategory/:CategoryID
// expected parameters: int CategoryID in URL path
// returns posts belonging to a specific category
router.get("/HydroLodge/Wordpress/ByCategory/:CategoryID", async (req, res) => {
  try {
    const localhostWordpress = req.app.locals.localhostWordpress;

    if (!localhostWordpress) {
      return res.status(500).json({
        message: "WordPress value has not been set.",
      });
    }

    const { CategoryID } = req.params;

    if (!CategoryID || isNaN(CategoryID)) {
      return res.status(400).json({
        message: "A valid numeric CategoryID is required.",
      });
    }

    const url = `http://${localhostWordpress}/wp-json/wp/v2/posts?categories=${CategoryID}&_fields=id,categories,title,content,excerpt,date_gmt,modified_gmt`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `WordPress API returned ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error retrieving posts by category.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/Wordpress/GetByArticleID/:ArticleID
// expected parameter: integer ArticleID in URL
// returns a single post by ID
router.get("/HydroLodge/Wordpress/GetByArticleID/:ArticleID", async (req, res) => {
  try {
    const localhostWordpress = req.app.locals.localhostWordpress;

    if (!localhostWordpress) {
      return res.status(500).json({
        message: "WordPress value has not been set.",
      });
    }

    const { ArticleID } = req.params;

    // Validate ID
    if (!ArticleID || isNaN(ArticleID)) {
      return res.status(400).json({
        message: "A valid numeric ArticleID is required.",
      });
    }

    const url = `http://${localhostWordpress}/wp-json/wp/v2/posts/${ArticleID}?_fields=id,categories,title,content,excerpt,date_gmt,modified_gmt,guid`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `WordPress API returned ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error retrieving post by ID.",
      error: error.message,
    });
  }
});

module.exports = router;
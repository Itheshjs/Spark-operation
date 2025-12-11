import org.apache.spark.sql.{SparkSession, Dataset}
import org.apache.spark.sql.functions._
import spark.Spark._
import java.io.File
import java.nio.file.Files
import java.nio.file.Paths
import java.nio.file.StandardCopyOption

object Main {
  def main(args: Array[String]): Unit = {
    // Create SparkSession with big data optimizations
    val spark = SparkSession.builder()
      .appName("Product Sales Analyzer")
      .master("local[*]")
      .config("spark.sql.adaptive.enabled", "true")
      .config("spark.sql.adaptive.coalescePartitions.enabled", "true")
      .config("spark.serializer", "org.apache.spark.serializer.KryoSerializer")
      .getOrCreate()
    
    import spark.implicits._
    
    // Function to process CSV file and return JSON
    def processCSVFile(filePath: String): String = {
      try {
        // Read CSV file with big data optimizations
        val salesDF = spark.read
          .option("header", "true")
          .option("inferSchema", "true")
          .option("multiline", "true")
          .csv(filePath)
          .cache() // Cache for repeated operations
        
        // Calculate revenue column
        val salesWithRevenue = salesDF.withColumn("Revenue", col("Quantity") * col("Price"))
        
        // Group by product and calculate totals
        val summaryDF = salesWithRevenue
          .groupBy("Product")
          .sum("Quantity", "Revenue")
          .withColumnRenamed("sum(Quantity)", "TotalQuantity")
          .withColumnRenamed("sum(Revenue)", "TotalRevenue")
        
        // Convert to JSON for API response with limit for large datasets
        summaryDF.toJSON.take(1000).mkString("[", ",", "]")
      } catch {
        case e: Exception => 
          println(s"Error processing file: ${e.getMessage}")
          "[]"
      }
    }
    
    // Process default sales.csv file
    val defaultJsonData = processCSVFile("sales.csv")
    
    // Set up HTTP endpoints
    port(4567)
    
    // Get sales summary from default file
    get("/salesSummary", (req, res) => {
      res.`type`("application/json")
      res.header("Access-Control-Allow-Origin", "*")
      defaultJsonData
    })
    
    // Health check endpoint
    get("/health", (req, res) => {
      res.`type`("text/plain")
      res.header("Access-Control-Allow-Origin", "*")
      "OK"
    })
    
    println("Server started at http://localhost:4567")
    println("Endpoints available:")
    println("  - GET  /salesSummary  - Get sales summary from default file")
    println("  - GET  /health        - Health check")
    
    // Keep the application running
    spark.streams.awaitAnyTermination()
  }
}